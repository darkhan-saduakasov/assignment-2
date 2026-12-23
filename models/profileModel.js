const profiles = [
  {
    id: 1,
    name: 'Saduakasov Darkhan',
    email: 'darkhan@example.com',
    title: 'Software Engineering Student',
    biography: 'Second-year Software Engineering student in group SE-2508 at Astana IT University.',
    skills: ['JavaScript', 'Node.js']
  }
];

let nextId = 2;

function getAllProfiles() {
  return profiles;
}

function getProfileById(id) {
  return profiles.find(profile => profile.id === id);
}

function createProfile(data) {
  const profile = {
    id: nextId,
    name: data.name,
    email: data.email,
    title: data.title,
    biography: data.biography,
    skills: data.skills || []
  };

  nextId += 1;
  profiles.push(profile);
  return profile;
}

function updateProfile(id, data) {
  const profile = getProfileById(id);
  if (!profile) return null;

  profile.name = data.name;
  profile.email = data.email;
  profile.title = data.title;
  profile.biography = data.biography;
  profile.skills = data.skills || [];
  return profile;
}

function deleteProfile(id) {
  const index = profiles.findIndex(profile => profile.id === id);
  if (index === -1) return null;

  const deletedProfile = profiles.splice(index, 1)[0];
  return deletedProfile;
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};
