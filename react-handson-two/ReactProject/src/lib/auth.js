// import { Client, Account, ID } from "appwrite";
// import conf from "../conf/conf";

// export class AuthService {
//   client = new Client();
//   account;

//   constructor() {
//     console.log("The value are: ", conf.appwriteUrl, conf.appwriteprojectId);
//     this.client
//       .setEndpoint(conf.appwriteUrl)
//       .setProject(conf.appwriteprojectId);
//     this.account = new Account(this.client);
//   }

//   async logout() {
//     try {
//       await account.deleteSession({ sessionId: "current" });
//     } catch (error) {
//       console.log("Error occured !!", error);
//     }
//   }

//   async login({ email, password }) {
//     try {
//       return await account.createEmailPasswordSession({
//         email,
//         password,
//       });
//     } catch (error) {
//       console.log("Error occured !!", error);
//     }
//     return null;
//   }

//   async getCurrentUser() {
//     try {
//       return await this.account.get();
//     } catch (error) {
//       console.log("Appwrite serive :: getCurrentUser :: error", error);
//     }

//     return null;
//   }
//   async createAccount({ email, password, name }) {
//     try {
//       const userAccount = await this.account.create(
//         ID.unique(),
//         email,
//         password,
//         name,
//       );
//       if (userAccount) {
//         //do something here
//         return this.login({ email, password });
//       } else {
//         return userAccount;
//       }
//     } catch (error) {
//       console.log("Error occured !!", error);
//     }
//   }
// }

// const authService = new AuthService();

// export default authService;

import { Client, Account, ID } from "appwrite";
import conf from "../conf/conf";

export class AuthService {
  client = new Client();
  account;

  constructor() {
    try {
      console.log("Initializing Appwrite Client with:");
      console.log("URL:", conf.appwriteUrl);
      console.log("Project ID:", conf.appwriteProjectId);

      this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectId);

      this.account = new Account(this.client);
    } catch (error) {
      console.error("AuthService constructor error:", error.message || error);
    }
  }

  async logout() {
    try {
      await this.account.deleteSession({ sessionId: "current" });
      console.log("Logout successful");
    } catch (error) {
      console.error(
        "Logout failed. User might not be logged in:",
        error.message || error,
      );
    }
  }

  async login({ email, password }) {
    try {
      const session = await this.account.createEmailPasswordSession({
        email,
        password,
      });
      console.log(`Login successful for: ${email}`);
      return session;
    } catch (error) {
      console.error(
        `Login failed for ${email}. Check credentials or network.`,
        error.message || error,
      );
      return null;
    }
  }

  async getCurrentUser() {
    try {
      const user = await this.account.get();
      console.log("Current user fetched:", user);
      return user;
    } catch (error) {
      console.error(
        "Fetching current user failed. The user might not be logged in or session expired:",
        error.message || error,
      );
      return null;
    }
  }

  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create(
        ID.unique(),
        email,
        password,
        name,
      );
      console.log("Account created successfully for:", email);
      // Automatically log in after creating account
      return this.login({ email, password });
    } catch (error) {
      console.error(
        `Creating account failed for ${email}. Possible reasons: email already exists, weak password, or network issue.`,
        error.message || error,
      );
      return null;
    }
  }
}

const authService = new AuthService();
export default authService;
