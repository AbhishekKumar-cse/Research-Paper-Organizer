import mongoose from "mongoose";

const shareLinkSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    token: { type: String, required: true, unique: true },
    paperIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "ResearchPaper" }],
    createdAt: { type: Date, default: Date.now },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

const ShareLink = mongoose.model("ShareLink", shareLinkSchema);
export default ShareLink;
