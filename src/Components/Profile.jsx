  import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { AlertCircle } from "lucide-react";

import ProfilePhoto from "./profile/ProfilePhoto";
import PhotoLightbox from "./profile/PhotoLightbox";
import AboutSection from "./profile/AboutSection";
import SkillsSection from "./profile/SkillSection";
import EducationSection from "./profile/EducationSection";
import PersonalInfo from "./profile/PersonalInfo";
import ProfileActions from "./profile/ProfileActions";

import useProfileData from "../hooks/useProfileData";
import useProfilePhoto from "../hooks/useProfilePhoto";

export default function Profile() {
  // Profile data hook
  const { profile, setProfile, loading, loadError } = useProfileData();

  // Profile photo hook
  const {
    selectedFile,
    previewUrl,
    uploading,
    uploadError,
    isRemoving,
    removeError,
    handleFileSelect,
    cancelPhotoSelection,
    handleProfilePhotoUpload,
    handleRemovePhoto,
  } = useProfilePhoto(profile, setProfile);

  // Profile editing states
  const [isEditing, setIsEditing] = useState(false);
  const [editProfile, setEditProfile] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);

  // Photo lightbox state
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);

  // AI bio states
  const [isGenerating, setIsGenerating] = useState(false);
  const [bioError, setBioError] = useState(null);

  // Handle photo lightbox keyboard events
  useEffect(() => {
    if (!isPhotoOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsPhotoOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isPhotoOpen]);

  // Update education field
  const updateEducationField = (index, field, value) => {
    const updatedEducation = [...(editProfile.education || [])];

    updatedEducation[index] = {
      ...updatedEducation[index],
      [field]: value,
    };

    setEditProfile({
      ...editProfile,
      education: updatedEducation,
    });
  };

  // Remove education
  const removeEducation = (index) => {
    const updatedEducation = (editProfile.education || []).filter(
      (_, i) => i !== index
    );

    setEditProfile({
      ...editProfile,
      education: updatedEducation,
    });
  };

  // Save profile
  const handleSave = async () => {
    setSaveError(null);
    setIsSaving(true);

    try {
      const updatedData = {
        firstName: editProfile.firstName,
        lastName: editProfile.lastName,
        age: editProfile.age,
        about: editProfile.about,
        skills: (editProfile.skills || []).filter(Boolean),
        education: (editProfile.education || []).map(({ ...edu }) => edu),
      };

      await axios.patch(`${BASE_URL}/profile/edit`, updatedData, {
        withCredentials: true,
      });

      setProfile({ ...profile, ...updatedData });
      setIsEditing(false);
    } catch (err) {
      console.error(err.response?.data || err.message);

      setSaveError(
        err.response?.data?.message ||
          err.response?.data ||
          "Couldn't save your changes. Try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  // Generate AI bio
  const handleGenerateBio = async () => {
    if (!profile.skills || profile.skills.length === 0) {
      setBioError("Add your skills and save your profile first");
      return;
    }

    setBioError(null);
    setIsGenerating(true);

    try {
      const res = await axios.post(
        `${BASE_URL}/ai/bio`,
        {},
        {
          withCredentials: true,
        }
      );

      setEditProfile((prev) => ({
        ...prev,
        about: res.data.bio,
      }));
    } catch (err) {
      console.error(err.response?.data || err.message);

      setBioError(
        err.response?.data?.message || "Couldn't generate bio. Try again."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-(--color-background)">
        <p className="text-sm font-medium text-slate-500">
          Loading profile...
        </p>
      </main>
    );
  }

  // Error state
  if (loadError || !profile) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-(--color-background) px-5">
        <div className="flex max-w-md items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <p>{loadError || "Profile not found."}</p>
        </div>
      </main>
    );
  }

  const avatarColor = "#2563EB";

  const displayImageSrc =
    previewUrl ||
    (profile.profilePic
      ? profile.profilePic.startsWith("http")
        ? profile.profilePic
        : `${BASE_URL}${profile.profilePic}`
      : null);

  return (
    <main className="min-h-screen bg-(--color-background) px-5 py-10 font-sans">
      <div className="mx-auto max-w-2xl">

        {/* Page heading */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your developer profile
          </p>
        </div>

        {/* Profile Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          {/* Save Error */}
          {saveError && (
            <div
              role="alert"
              className="mb-6 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{saveError}</span>
            </div>
          )}

          {/* Profile Photo */}
          <ProfilePhoto
            profile={profile}
            displayImageSrc={displayImageSrc}
            avatarColor={avatarColor}
            setIsPhotoOpen={setIsPhotoOpen}
            handleFileSelect={handleFileSelect}
            uploadError={uploadError}
            removeError={removeError}
            selectedFile={selectedFile}
            cancelPhotoSelection={cancelPhotoSelection}
            uploading={uploading}
            handleProfilePhotoUpload={handleProfilePhotoUpload}
            isRemoving={isRemoving}
            handleRemovePhoto={handleRemovePhoto}
          />

          {/* Name and Age */}
          <PersonalInfo
            isEditing={isEditing}
            editProfile={editProfile}
            setEditProfile={setEditProfile}
            isSaving={isSaving}
            profile={profile}
          />

          <div className="my-8 border-t border-slate-100" />

          {/* About */}
          <AboutSection
            isEditing={isEditing}
            handleGenerateBio={handleGenerateBio}
            isGenerating={isGenerating}
            isSaving={isSaving}
            bioError={bioError}
            editProfile={editProfile}
            setEditProfile={setEditProfile}
            profile={profile}
          />

          <div className="my-8 border-t border-slate-100" />

          {/* Skills */}
          <SkillsSection
            isEditing={isEditing}
            editProfile={editProfile}
            setEditProfile={setEditProfile}
            isSaving={isSaving}
            profile={profile}
          />

          <div className="my-8 border-t border-slate-100" />

          {/* Education */}
          <EducationSection
            isEditing={isEditing}
            editProfile={editProfile}
            setEditProfile={setEditProfile}
            isSaving={isSaving}
            profile={profile}
            updateEducationField={updateEducationField}
            removeEducation={removeEducation}
          />

          {/* Edit / Save Actions */}
          <ProfileActions
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            isSaving={isSaving}
            handleSave={handleSave}
            setSaveError={setSaveError}
            profile={profile}
            setEditProfile={setEditProfile}
          />
        </div>
      </div>

      {/* Photo Lightbox */}
      <PhotoLightbox
        isPhotoOpen={isPhotoOpen}
        displayImageSrc={displayImageSrc}
        setIsPhotoOpen={setIsPhotoOpen}
        profile={profile}
      />
    </main>
  );
}
