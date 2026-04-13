import { Client, Databases, Storage, Query, ID, TablesDB } from "appwrite";
import conf from "../conf/conf";

class Service {
  client = new Client();
  databases;
  bucket;
  tablesDB;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteprojectId);
    this.databases = new Databases(this.client);
    this.bucket = new Storage(this.client);
    this.tablesDB = new TablesDB(this.client);
  }

  async createPost({ title, slug, content, featuredImage, status, userId }) {
    try {
      return await this.tablesDB.createRow({
        databaseId: conf.appwritedatabaseId,
        tableId: conf.appwritetableId,
        rowId: slug,
        data: {
          title: title,
          content: content,
          featuredImage: featuredImage,
          status: status,
          userId: userId,
        },
      });
    } catch (error) {
      console.log("Error occured !!", error);
    }
  }

  async getPosts() {
    try {
      return await this.tablesDB.listRows({
        databaseId: conf.appwritedatabaseId,
        tableId: conf.appwritetableId,
        queries: [Query.equal("status", "active")],
      });
    } catch (error) {
      console.log("Error occured !!", error);
    }
  }

  async getPost(slug) {
    try {
      return await this.tablesDB.getRow({
        databaseId: conf.appwritedatabaseId,
        tableId: conf.appwritetableId,
        rowId: slug,
      });
    } catch (error) {
      console.log("Error occured !!", error);
    }
  }

  async updatePost(slug, { title, content, featuredImage, status }) {
    try {
      return await this.tablesDB.updateRow(
        conf.appwritedatabaseId,
        conf.appwritetableId,
        slug,
        { title, content, featuredImage, status },
      );
    } catch (error) {
      console.log("Error occured !!", error);
    }
  }

  async deletePost(slug) {
    try {
      await this.tablesDB.deleteRow({
        databaseId: conf.appwritedatabaseId,
        tableId: conf.appwritetableId,
        rowId: slug,
      });
    } catch (error) {
      console.log("Error occured !!", error);
    }
  }

  //file

  async uploadFile(file) {
    try {
      return await this.bucket.createFile({
        bucketId: conf.appwritebuckedId,
        fileId: ID.unique(),
        file: file,
      });
    } catch (error) {
      console.log("Error occured !!", error);
    }
  }

  async deleteFile(fileId) {
    try {
      await this.bucket.deleteFile({
        bucketId: conf.appwritebuckedId,
        fileId: fileId,
      });
    } catch (error) {
      console.log("Error occured !!", error);
    }
  }
}
const appwriteService = new Service();

export default appwriteService;
