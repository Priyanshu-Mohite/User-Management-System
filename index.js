const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended: true}));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "delta_app",
  password: 'DP_nahi_lagegi'
});

// using faker

let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
}

// INSERT new data

let q = "INSERT INTO user (id, username, email, password) VALUES ?";

// HOME route 
app.get("/", (req, res) => {
    let q = `SELECT count(*) FROM user`;
    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            // console.log(result[0]["count(*)"]);
            let cnt = result[0]["count(*)"];
            // res.send(result[0]["count(*)"]);
            res.render("home.ejs", {cnt});
        });
    } catch (err) {
      console.log(err);
      res.send("some error in database");
    }
});

// SHOW route

app.get("/user", (req, res) => {
  let q = `SELECT * FROM user`;
  // res.send("success");
  try {
        connection.query(q, (err, users) => {
            if (err) throw err;
            // console.log(users);
            // res.send(users);
            res.render("show_users.ejs", {users});
        });
    } catch (err) {
      console.log(err);
      res.send("some error in database");
    }
});

//Edit route

app.get("/user/:id/edit", (req, res) => {
  let {id} = req.params;
  let q = `select * from user where id='${id}'`;
  // console.log(id);
  try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            let user = result[0];
            // console.log(result);
            res.render("edit.ejs", {user});
        });
    } catch (err) {
      console.log(err);
      res.send("some error in database");
    }
});

//update (DB)route

app.patch("/user/:id", (req, res) => {
  // res.send("updated");
  let {id} = req.params;
  let {password: formPass, username: newUsername} = req.body;

  let q = `select * from user where id='${id}'`;

  try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            let user = result[0];
            if(formPass != user.password) {
              res.render("wrong_pass.ejs");
              // res.send("WRONG PASSWORD");
            } else {
              let q2 = `update user set username='${newUsername}' where id='${id}'`;
              connection.query(q2, (err, result) => {
                if (err) throw err;
                res.redirect("/user");
              });
            }
            // res.send(user);
        });
    } catch (err) {
      console.log(err);
      res.send("some error in database");
    }
});

app.listen("8080", () => {
    console.log("server is listining to port 8080");
})

// try {
//     connection.query(q, [data], (err, result) => {
//         if (err) throw err;
//         console.log(result); 
//     });
// } catch (err) {
//     console.log(err);
// }

// connection.end();