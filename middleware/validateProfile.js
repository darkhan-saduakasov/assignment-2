function validateProfile(req, res, next) {
  const profile = req.body;

  if (!profile || typeof profile !== 'object' || Array.isArray(profile)) {
    return res.status(400).json({ error: 'Send a profile as a JSON object.' });
  }

  const requiredFields = ['name', 'email', 'title', 'biography'];
  for (const field of requiredFields) {
    if (typeof profile[field] !== 'string' || profile[field].trim() === '') {
      return res.status(400).json({ error: `${field} is required.` });
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
    return res.status(400).json({ error: 'Enter a valid email address.' });
  }

  if (profile.skills !== undefined &&
      (!Array.isArray(profile.skills) ||
       !profile.skills.every(skill => typeof skill === 'string' && skill.trim() !== ''))) {
    return res.status(400).json({ error: 'skills must be an array of nonempty strings.' });
  }

  next();
}

module.exports = validateProfile;
