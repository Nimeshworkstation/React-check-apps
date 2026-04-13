const conf = {
  appwriteUrl: String(import.meta.env.VITE_APPWRITE_URL),
  appwriteprojectId: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
  appwritetableId: String(import.meta.env.VITE_APPWRITE_TABLE_ID),
  appwritebuckedId: String(import.meta.env.VITE_APPWRITE_BUCKET_ID),
  appwritedatabaseId: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
};

export default conf;
