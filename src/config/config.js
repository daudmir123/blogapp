const config = {
  appwriteEndpoint: String(import.meta.env.VITE_APP_APPWRITE_ENDPOINT),
  appwriteProjectId: String(import.meta.env.VITE_APP_APPWRITE_PROJECT_ID),
  appwriteDatabaseId: String(import.meta.env.VITE_APP_APPWRITE_DATABASE_ID),
  // appwriteDatabaseName: String(import.meta.env.VITE_APP_APPWRITE_DATABASE_NAME),
  appwriteCollectionId: String(import.meta.env.VITE_APP_APPWRITE_COLLECTION_ID),
  appwriteBucketId: String(import.meta.env.VITE_APP_APPWRITE_BUCKET_ID),
  tinyMaeApi: String(import.meta.env.VITE_APP_TINYMAE_APIKEY),
};

export default config;
