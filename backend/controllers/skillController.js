const Skill = require("../models/Skill");

// @desc    Get all skills
// @route   GET /api/skills
// @access  Public
const getSkills = async (req, res) => {
  try {
    const skills = await Skill.find().sort({ order: 1, createdAt: 1 });
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a skill
// @route   POST /api/skills
// @access  Private (admin)
const createSkill = async (req, res) => {
  try {
    const { name, icon, level, order } = req.body;

    if (!name || !String(name).trim()) {
      return res.status(400).json({ message: "Skill name is required" });
    }

    const skill = await Skill.create({
      name: String(name).trim(),
      icon: icon || "code",
      level: Number(level) || 0,
      order: Number(order) || 0,
    });

    res.status(201).json(skill);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "This skill already exists" });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a skill
// @route   PUT /api/skills/:id
// @access  Private (admin)
const updateSkill = async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: "Skill not found" });
    }

    const updated = await Skill.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name !== undefined ? String(req.body.name).trim() : skill.name,
        icon: req.body.icon !== undefined ? req.body.icon : skill.icon,
        level: req.body.level !== undefined ? Number(req.body.level) : skill.level,
        order: req.body.order !== undefined ? Number(req.body.order) : skill.order,
      },
      { new: true, runValidators: true }
    );

    res.json(updated);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "This skill already exists" });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a skill
// @route   DELETE /api/skills/:id
// @access  Private (admin)
const deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: "Skill not found" });
    }

    await Skill.findByIdAndDelete(req.params.id);
    res.json({ message: "Skill deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getSkills, createSkill, updateSkill, deleteSkill };
