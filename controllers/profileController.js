const profileModel = require('../models/profileModel');

function readId(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    res.status(400).json({ error: 'ID must be a positive number.' });
    return null;
  }
  return id;
}

function getAllProfiles(req, res) {
  res.status(200).json(profileModel.getAllProfiles());
}

function getProfileById(req, res) {
  const id = readId(req, res);
  if (id === null) return;

  const profile = profileModel.getProfileById(id);
  if (!profile) return res.status(404).json({ error: 'Profile not found.' });

  res.status(200).json(profile);
}

function createProfile(req, res) {
  const profile = profileModel.createProfile(req.body);
  res.status(201).json(profile);
}

function updateProfile(req, res) {
  const id = readId(req, res);
  if (id === null) return;

  const profile = profileModel.updateProfile(id, req.body);
  if (!profile) return res.status(404).json({ error: 'Profile not found.' });

  res.status(200).json(profile);
}

function deleteProfile(req, res) {
  const id = readId(req, res);
  if (id === null) return;

  const profile = profileModel.deleteProfile(id);
  if (!profile) return res.status(404).json({ error: 'Profile not found.' });

  res.status(200).json({ message: 'Profile deleted.', profile });
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};
