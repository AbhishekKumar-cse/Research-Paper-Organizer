import express from "express";
import { v4 as uuidv4 } from "uuid";
import ShareLink from "../models/shareLink.js";
import ResearchPaper from "../models/researchPaper.js";
import { authMiddleware } from "../middleware/auth.js"; // see note below

const router = express.Router();

// POST /api/share - Generate share link for logged-in user's library
router.post("/", authMiddleware, async (req, res) => {
  try {
    const owner = req.user.id; // Populated by authMiddleware from JWT
    // Can extend to allow selection of specific papers, here all user's papers
    const userPapers = await ResearchPaper.find({ owner });
    const paperIds = userPapers.map(paper => paper._id);
    const token = uuidv4();

    const shareLink = new ShareLink({
      owner,
      token,
      paperIds
    });

    await shareLink.save();

    res.json({ url: `/shared-library.html?token=${token}` });
  } catch (err) {
    res.status(500).json({ error: "Failed to create share link" });
  }
});

// GET /api/share/:token - Retrieve shared library by token (read-only)
router.get("/:token", async (req, res) => {
  try {
    const shareLink = await ShareLink.findOne({ token: req.params.token, isActive: true });
    if (!shareLink) return res.json({ papers: [] });

    const papers = await ResearchPaper.find({ _id: { $in: shareLink.paperIds } })
      .select("-notes -annotations -isFavorite -cloudProvider -cloudFileUrl -rating"); // Hide private fields

    res.json({ papers });
  } catch (err) {
    res.status(500).json({ error: "Failed to load shared library content" });
  }
});

export default router;
