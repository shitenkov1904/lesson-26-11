import mongoose from "mongoose";

const emoteSchema = mongoose.Schema({
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  chat: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Chat",
    required: true,
  },
  emote: {
    type: mongoose.Schema.Types.ObjectId,
    enum: ["angry", "sad", "happy"],
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  content: {
    type: String,
  },
},
  {
  		timestamps: true,
		toJSON: { virtuals: true },
		toObject: { virtuals: true }
  }
);
const Emote = new mongoose.model('Emote', emoteSchema)
export default Emote