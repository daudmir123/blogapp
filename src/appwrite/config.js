import config from "../config/config";
import { Client, TablesDB, Storage, Databases, Query, ID } from "appwrite";

export class Service {
  client = new Client();
  tablesDB;
  storage;
  database;
  constructor() {
    this.client
      .setEndpoint(config.appwriteEndpoint) // Your API Endpoint
      .setProject(config.appwriteProjectId);
    this.tablesDB = new TablesDB(this.client);
    this.storage = new Storage(this.client);
    this.database = new Databases(this.client);
  }
  async createPost({ title, content, status, slug, feature_image, userId }) {
    try {
      return await this.tablesDB.createRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteCollectionId,
        rowId: slug,
        data: {
          title,
          content,
          status,
          feature_image,
          userId,
        },
      });
    } catch (error) {
      console.log(`Error creating post: ${error}`);
    }
  }
  async updatePost(slug, { title, content, feature_image, status }) {
    try {
      return await this.tablesDB.updateRow(
        config.appwriteDatabaseId,
        config.appwriteCollectionId,
        slug,
        { title, content, feature_image, status },
      );
    } catch (error) {
      console.log(`Error in updating post: ${error}`);
    }
  }
  async deletePost(slug) {
    try {
      await this.tablesDB.deleteRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteCollectionId,
        rowId: slug,
      });
      return true;
    } catch (error) {
      console.log(`Error in deleting: ${error}`);
      return false;
    }
  }
  async getPost(slug) {
    return await this.database.getDocument({
      databaseId: config.appwriteDatabaseId,
      collectionId: config.appwriteCollectionId,
      documentId: slug,
    });
  }
  async getAllPost() {
    return await this.database.listDocuments({
      databaseId: config.appwriteDatabaseId,
      collectionId: config.appwriteCollectionId,
      // query ki smj nai lgi
      queries: [Query.equal("status", "active")],
    });
  }
  //   upload file
  async uploadFile(file) {
    return await this.storage.createFile({
      bucketId: config.appwriteBucketId,
      fileId: ID.unique(),
      file,
    });
  }
  async deleteFile(fileId) {
    try {
      await this.storage.deleteFile({
        bucketId: config.appwriteBucketId,
        fileId,
      });
      //   await to return krane mai aur try k bd return krane ma kiya farak ha
      return true;
    } catch (error) {
      console.log(`Error in deleting: ${error}`);
      return false;
    }
  }
  previewFile(fileId) {
    return this.storage.getFilePreview({
      bucketId: config.appwriteBucketId,
      fileId,
    });
  }
}

const service = new Service();
export default service;
