const express = require("express");
const pool = require("../db");
const auth = require("../middleware/auth");
const multer = require("multer");
const path = require("path");

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: "./src/uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// GET MEMES (search, sorting, nearby)
router.get("/", async (req, res) => {
  try {
    const { q, category, sort, nearby, lat, long } = req.query;

    let sql = `
      SELECT memes.*, users.username,
      (
        SELECT COUNT(*) FROM reactions WHERE meme_id = memes.id
      ) AS reaction_count
      FROM memes
      JOIN users ON users.id = memes.uploader_id
      WHERE 1 = 1
    `;

    const params = [];

    // Search
    if (q) {
      sql += " AND (memes.title LIKE ? OR memes.caption LIKE ?)";
      params.push(`%${q}%`, `%${q}%`);
    }

    // Category
    if (category) {
      sql += " AND memes.category = ?";
      params.push(category);
    }

    // Nearby filter
    if (nearby === "true" && lat && long) {
      sql += `
        AND (
          6371 * ACOS(
            COS(RADIANS(?)) * COS(RADIANS(users.location_lat)) *
            COS(RADIANS(users.location_long) - RADIANS(?)) +
            SIN(RADIANS(?)) * SIN(RADIANS(users.location_lat))
          )
        ) < 50
      `;
      params.push(lat, long, lat);
    }

    // Sorting
    if (sort === "trending") {
      sql += " ORDER BY reaction_count DESC";
    } else {
      sql += " ORDER BY memes.created_at DESC";
    }

    const [rows] = await pool.query(sql, params);
    res.json(rows);

  } catch (err) {
    console.error("FETCH MEMES ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// UPLOAD MEME
router.post("/upload", auth, upload.single("image"), async (req, res) => {
  try {
    const { title, caption, category } = req.body;

    const image_url = `http://localhost:5000/uploads/${req.file.filename}`;


    const [result] = await pool.query(
      "INSERT INTO memes (title, caption, image_url, category, uploader_id) VALUES (?, ?, ?, ?, ?)",
      [title, caption, image_url, category, req.user.id]
    );

    res.json({ id: result.insertId, image_url });
  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// REACT (toggle)
router.post("/react/:memeId", auth, async (req, res) => {
  try {
    const memeId = req.params.memeId;
    const { type } = req.body;
    const userId = req.user.id;

    const [exists] = await pool.query(
      "SELECT id FROM reactions WHERE meme_id = ? AND user_id = ? AND reaction_type = ?",
      [memeId, userId, type]
    );

    if (exists.length > 0) {
      await pool.query(
        "DELETE FROM reactions WHERE meme_id = ? AND user_id = ? AND reaction_type = ?",
        [memeId, userId, type]
      );
      return res.json({ removed: true });
    }

    await pool.query(
      "INSERT INTO reactions (meme_id, user_id, reaction_type) VALUES (?, ?, ?)",
      [memeId, userId, type]
    );

    res.json({ added: true });

  } catch (err) {
    console.error("REACTION ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE MEME
router.delete("/:id", auth, async (req, res) => {
  try {
    const memeId = req.params.id;
    const userId = req.user.id;

    const [owns] = await pool.query(
      "SELECT id FROM memes WHERE id = ? AND uploader_id = ?",
      [memeId, userId]
    );

    if (owns.length === 0)
      return res.status(403).json({ message: "Not allowed" });

    await pool.query("DELETE FROM memes WHERE id = ?", [memeId]);

    res.json({ message: "Deleted" });

  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});
// UPDATE MEME (only owner)
router.put("/:id", auth, async (req, res) => {
  try {
    const memeId = req.params.id;
    const userId = req.user.id;
    const { title, caption, category } = req.body;

    // Check ownership
    const [rows] = await pool.query(
      "SELECT * FROM memes WHERE id = ? AND uploader_id = ?",
      [memeId, userId]
    );

    if (rows.length === 0)
      return res.status(403).json({ message: "Not allowed" });

    await pool.query(
      "UPDATE memes SET title=?, caption=?, category=? WHERE id=?",
      [title, caption, category, memeId]
    );

    res.json({ message: "Updated successfully" });
  } catch (err) {
    console.error("UPDATE ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});
// GET ALL MEMES USER REACTED TO
router.get("/reactions/:userId", auth, async (req, res) => {
  try {
    const userId = req.params.userId;

    const [rows] = await pool.query(
      `
      SELECT memes.*, reactions.reaction_type
      FROM reactions
      JOIN memes ON memes.id = reactions.meme_id
      WHERE reactions.user_id = ?
      ORDER BY reactions.created_at DESC
      `,
      [userId]
    );

    res.json(rows);
  } catch (err) {
    console.error("REACTIONS FETCH ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
