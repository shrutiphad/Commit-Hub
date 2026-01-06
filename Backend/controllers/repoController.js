const mongoose = require("mongoose");
const Repository = require("../models/repoModel");

async function createRepository(req, res) {
  const { owner, name, issues = [], content = [], description, visibility = true } = req.body;

  try {
    if (!name || !owner) {
      return res.status(400).json({ message: "Name and owner are required" });
    }

    if (!mongoose.Types.ObjectId.isValid(owner)) {
      return res.status(400).json({ message: "Invalid owner ID" });
    }

    const repository = await Repository.create({
      name,
      description,
      visibility,
      owner,
      content,
      issues,
    });

    res.status(201).json(repository);
  } catch (err) {
    console.error("Create repo error:", err);
    res.status(500).json({ message: "Server error" });
  }
}


async function getAllRepositories(req, res) {
  try {
    const repositories = await Repository.find({})
      .populate("owner", "username email")
      .populate("issues");

    res.json(repositories);
  } catch (err) {
    console.error("Fetch all repos error:", err);
    res.status(500).json({ message: "Server error" });
  }
}


async function fetchRepositoryById(req, res) {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid repository ID" });
  }

  try {
    const repository = await Repository.findById(id)
      .populate("owner", "username email")
      .populate("issues");

    if (!repository) {
      return res.status(404).json({ message: "Repository not found" });
    }

    res.json(repository);
  } catch (err) {
    console.error("Fetch repo by ID error:", err);
    res.status(500).json({ message: "Server error" });
  }
}


async function fetchRepositoryByName(req, res) {
  const { name } = req.params;

  try {
    const repositories = await Repository.find({ name })
      .populate("owner", "username email")
      .populate("issues");

    res.json(repositories);
  } catch (err) {
    console.error("Fetch repo by name error:", err);
    res.status(500).json({ message: "Server error" });
  }
}


async function fetchRepositoriesForCurrentUser(req, res) {
  const { userID } = req.params;

  if (!mongoose.Types.ObjectId.isValid(userID)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }

  try {
    const repositories = await Repository.find({ owner: userID });

    res.json(repositories); 
  } catch (err) {
    console.error("Fetch user repos error:", err);
    res.status(500).json({ message: "Server error" });
  }
}

async function updateRepositoryById(req, res) {
  const { id } = req.params;
  const { content, description } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid repository ID" });
  }

  try {
    const repository = await Repository.findById(id);
    if (!repository) {
      return res.status(404).json({ message: "Repository not found" });
    }

    if (content) repository.content.push(content);
    if (description) repository.description = description;

    await repository.save();

    res.json(repository);
  } catch (err) {
    console.error("Update repo error:", err);
    res.status(500).json({ message: "Server error" });
  }
}


async function toggleVisibilityById(req, res) {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid repository ID" });
  }

  try {
    const repository = await Repository.findById(id);
    if (!repository) {
      return res.status(404).json({ message: "Repository not found" });
    }

    repository.visibility = !repository.visibility;
    await repository.save();

    res.json(repository);
  } catch (err) {
    console.error("Toggle visibility error:", err);
    res.status(500).json({ message: "Server error" });
  }
}


async function deleteRepositoryById(req, res) {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid repository ID" });
  }

  try {
    const repository = await Repository.findByIdAndDelete(id);
    if (!repository) {
      return res.status(404).json({ message: "Repository not found" });
    }

    res.json({ message: "Repository deleted successfully" });
  } catch (err) {
    console.error("Delete repo error:", err);
    res.status(500).json({ message: "Server error" });
  }
}


module.exports = {
  createRepository,
  getAllRepositories,
  fetchRepositoryById,
  fetchRepositoryByName,
  fetchRepositoriesForCurrentUser,
  updateRepositoryById,
  toggleVisibilityById,
  deleteRepositoryById,
};
