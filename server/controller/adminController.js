import User from "../models/User.js";

export const getAllUsers = async (req, res) => {
  try {
    // const users = await User.find().select("-password -__v");

    const users = await User.aggregate([
      {
        $addFields: {
          sortOrder: {
            $switch: {
              branches: [
                { case: { $eq: ["$status", "pending"] }, then: 1 },
                { case: { $eq: ["$status", "approved"] }, then: 2 },
                { case: { $eq: ["$status", "rejected"] }, then: 3 },
              ],
              default: 4,
            },
          },
        },
      },
      {
        $sort: { sortOrder: 1 },
      },
      {
        $project: {
          password: 0,
          __v: 0,
          sortOrder: 0,
        },
      },
    ]);

    return res
      .status(200)
      .json({ success: true, count: users.length, data: users });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "invalid status value" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { status: status },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const message = status === "approved" ? "user approved" : "user rejected";
    return res.status(200).json({ message, updatedUser });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
