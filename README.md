# Premium Mobile Shop - AngularJS Web App

This is a responsive, dynamic web application built entirely using **AngularJS (1.x)** and styled with **Bootstrap 5**.

## 🚀 Features
* **Dynamic Product Listing**: View premium mobile phones with up-to-date Indian Rupee (₹) pricing and high-quality local images.
* **Product Details**: Dive deep into specific device specifications.
* **Shopping Cart**: Fully functional cart utilizing local storage to maintain state.
* **Authentication**: Simulated login system (`admin` / `password`) protecting the checkout flow.

---

## 🛠️ How to Run the Website Locally

Because this application utilizes AngularJS routing (`ngRoute`), it needs to be served via a local web server rather than simply opening the `index.html` file directly from the file system (which can cause Cross-Origin or protocol restrictions).

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your computer, which comes with `npx`.

### Step-by-Step Instructions

1. **Open your Terminal (Command Prompt or PowerShell)**.
2. **Navigate to the project folder**. Use the `cd` command to change directories to where you saved this project folder:
   ```bash
   cd C:\Users\bhupesh\Desktop\Angular_Practice\AngularJS\demo-app
   ```
3. **Start the local server**. Run the following command using `npx` to start a simple HTTP server on port 8081. The `-c-1` flag disables caching so your browser always fetches the latest code updates:
   ```bash
   npx --yes http-server . -p 8081 -c-1
   ```
4. **Open your Browser**.
   Open Google Chrome, Edge, or Firefox and go to:
   [http://127.0.0.1:8081](http://127.0.0.1:8081)

### 🔐 Login Credentials
To test the protected routing (e.g., viewing the Shopping Cart), you will need to log in.
* **Username**: `admin`
* **Password**: `password`

---

## 📁 Project Structure
* `index.html`: The main entry point and container for the app.
* `app.js`: Configures the AngularJS module (`mobileShopApp`) and routing (`ngRoute`).
* `css/styles.css`: Contains custom CSS variables and UI enhancements beyond Bootstrap.
* `views/`: Contains the HTML templates for Home, Product Details, Login, and Cart pages.
* `js/controllers/`: Contains the logic bridging the views and services.
* `js/services/`: Contains isolated business logic and mock data management (Cart, Products, Auth).
* `img/`: Contains the locally served high-resolution product images.
