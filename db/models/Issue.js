import mongoose from "mongoose"

const issueSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: "",
  },
  status: {
    type: String,
    enum: ["Backlog", "To Do", "In Progress", "Testing", "Done"],
    default: "Backlog",
  },
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project",
    required: true,
  },
  tasks: [
    {
      text: { type: String, required: true },
      completed: { type: Boolean, default: false },
    },
  ],
})

export default mongoose.model("Issue", issueSchema)
