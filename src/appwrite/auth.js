import config from "../config/config";
import { Client, Account, ID } from "appwrite";

export class AuthService {
  client = new Client();
  account;
  constructor() {
    this.client
      .setEndpoint(config.appwriteEndpoint) // Your API Endpoint
      .setProject(config.appwriteProjectId);
    this.account = new Account(this.client);
  }
  async createAccount({ email, password, name }) {
    try {
      const createAccount = await this.account.create({
        userId: ID.unique(),
        email: email,
        password: password,
        name: name,
      });

      if (createAccount) {
        return await this.loginAccount({ email, password });
      } else {
        // return whatever value is in create account: null, undefined etc
        return createAccount;
      }
    } catch (error) {
      console.log(`Account creation failed: ${error}`);
    }
  }
  async loginAccount({ email, password }) {
    try {
      const session = await this.account.createEmailPasswordSession({
        email: email,
        password: password,
      });
      return session;
    } catch (error) {
      console.log(`Login faild: ${error}`);
    }
  }
  async getCurrentUser() {
    try {
      const user = await this.account.get();
      if (user) {
        return user;
      } else {
        return null;
      }
    } catch (error) {
      console.log(`Error in getCurrentUSer: ${error}`);
    }
  }
  async getAccountLogout() {
    try {
      return await this.account.deleteSessions();
    } catch (error) {
      console.log(`Logout failed: ${error}`);
    }
  }
}

// single instance of auth service. singleton
const authservice = new AuthService();

export default authservice;
