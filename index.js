const http = require("http");
const { readData } = require("./fileSystem/file-manager,js");
const { v4 } = require("uuid");
const { writeData } = require("./fileSystem/file-manager,js");

const option = {
  "Content-Type": "application/json",
  "Access-Control-Alllow-origin": "*",
};
const app = http.createServer((req, res) => {
  const reqID = req.url.split("/")[2];
  // GET
  if (req.method === "GET" && req.url === "/get_all_students") {
    const students = readData("student.json");

    res.writeHead(200, option);
    res.end(JSON.stringify(students));
  }

  // GETONE
  if (req.method === "GET" && req.url === "get_one_student" + reqID) {
    const students = readData("student.json");

    const foundeStudent = students.find((item) => item.id === reqID);

    if (!foundeStudent) {
      req.writeHead(404, option);
      return req.end(
        JSON.stringify({
          massege: "student  not found",
        }),
      );
    }

    req.writeHead(200, option);
    req.end(JSON.stringify(foundeStudent));
  }

  // POST
  if (req.method === "POST" && req.url === "/add_student")
    req.on("data", (chunk) => {
      const { name, surname, profession } = JSON.parse(chunk);

      const fileData = readData("student.json");

      fileData.push({
        id: v4(),
        name,
        surname,
        profession,
      });

      req.writeHead(201, option);
      writeData("student.json", fileData);
      req.end(
        JSON.stringify({
          masseger: "Added new student",
        }),
      );
    });

  // PUT

  if (req.method === "PUT" && req.url === "/update_student/" + reqID) {
    req.end("data", (chunk) => {
      const { name, surname, profession } = JSON.parse(chunk);

      const fileData = readData("student.json");

      const foundeStudent = fileData.find((student) => student.id === reqID);

      if (!foundeStudent) {
        res.writeHead(404, option);
        return res.end(
          JSON.stringify({
            message: "Student not found",
          }),
        );
      }

      fileData.forEach((item) => {
        if (item.id === reqID) {
          item.name = name ? name : item.name;
          item.name = surname ? surname : item.surname;
          item.name = profession ? profession : item.profession;
        }
      });

      writeData("student.json", fileData);
      req.writeHead(200, option);
      req.end(
        JSON.stringify({
          massege: "Update student",
        }),
      );
    });
  }

  // ///delete////
  if (req.method === "DELETE" && req.url === "/delete_student/" + reqId) {
    const student = readData("student.json");

    const foundedStudent = student.find((item) => item.id === reqId);

    if (!foundedStudent) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "Student not found",
        }),
      );
    }

    student.forEach((item, index) => {
      if (item.id === reqId) {
        student.splice(index, 1);
      }
    });

    writeData("student.json", student);
    res.writeHead(200, option);
    res.end(
      JSON.stringify({
        message: "Deleted student",
      }),
    );
  }

  // uyga vazifa
  ///////////////////////car///////////////////

  //////get//////
  if (req.method === "GET" && req.url === "/get_all_cars") {
    const cars = readData("car.json");

    res.writeHead(200, {});
    res.end(JSON.stringify(cars));
  }

  /////getone///
  if (req.method === "GET" && req.url === "/get_one_car/" + reqId) {
    const cars = readData("car.json");

    const foundedCar = cars.find((item) => item.id === reqId);
    if (!foundedCar) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "car not found",
        }),
      );
    }
    res.writeHead(200, option);
    res.end(JSON.stringify(foundedCar));
  }

  /////post/////
  if (req.method === "POST" && req.url === "/add_car") {
    req.on("data", (chunk) => {
      const { name, color, year } = JSON.parse(chunk);

      const fileData = readData("car.json");
      fileData.push({
        id: v4(),
        name,
        color,
        year,
      });
      res.writeHead(201, option);
      writeData("car.json", fileData);
      res.end(
        JSON.stringify({
          message: "added new car",
        }),
      );
    });
  }

  ///////PUT////
  if (req.method === "PUT" && req.url === "/update_car/" + reqId) {
    req.on("data", (chunk) => {
      const { name, color, year } = JSON.parse(chunk);
      const fileData = readData("car.json");

      const foundedCar = fileData.find((car) => car.id === reqId);

      if (!foundedCar) {
        res.writeHead(404, option);
        return res.end(
          JSON.stringify({
            message: "car not found",
          }),
        );
      }
      fileData.forEach((item) => {
        if (item.id === reqId) {
          item.name = name ? name : item.name;
          item.color = color ? color : item.color;
          item.year = year ? year : item.year;
        }
      });
      writeData("car.json", fileData);
      res.writeHead(200, option);
      res.end(
        JSON.stringify({
          message: "Updated car",
        }),
      );
    });
  }

  ///delete///
  if (req.method === "DELETE" && req.url === "/delete_car/" + reqId) {
    const car = readData("car.json");

    const foundedCar = car.find((item) => item.id === reqId);

    if (!foundedCar) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "car not found",
        }),
      );
    }

    car.forEach((item, index) => {
      if (item.id === reqId) {
        car.splice(index, 1);
      }
    });

    writeData("car.json", car);
    res.writeHead(200, option);
    res.end(
      JSON.stringify({
        message: "Deleted car",
      }),
    );
  }

  ///////////////////////fruit///////////////////////
  ////// GET FRUITS //////
  if (req.method === "GET" && req.url === "/get_all_fruits") {
    const fruits = readData("fruit.json");
    res.writeHead(200, option);
    res.end(JSON.stringify(fruits));
  }

  ///// GET ONE FRUIT /////
  if (req.method === "GET" && req.url === "/get_one_fruit/" + reqId) {
    const fruits = readData("fruit.json");
    const foundedFruit = fruits.find((item) => item.id === reqId);

    if (!foundedFruit) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "Fruit not found",
        }),
      );
    }
    res.writeHead(200, option);
    res.end(JSON.stringify(foundedFruit));
  }

  ///// POST  /////
  if (req.method === "POST" && req.url === "/add_fruit") {
    req.on("data", (chunk) => {
      const { name, price, count } = JSON.parse(chunk);
      const fileData = readData("fruit.json");

      fileData.push({
        id: v4(),
        name,
        price,
        count,
      });

      writeData("fruit.json", fileData);
      res.writeHead(201, option);
      res.end(
        JSON.stringify({
          message: "Added new fruit",
        }),
      );
    });
  }

  /////// PUT /////
  if (req.method === "PUT" && req.url === "/update_fruit/" + reqId) {
    req.on("data", (chunk) => {
      const { name, price, count } = JSON.parse(chunk);
      const fileData = readData("fruit.json");

      const foundedFruit = fileData.find((fruit) => fruit.id === reqId);

      if (!foundedFruit) {
        res.writeHead(404, option);
        return res.end(
          JSON.stringify({
            message: "Fruit not found",
          }),
        );
      }

      fileData.forEach((item) => {
        if (item.id === reqId) {
          item.name = name ? name : item.name;
          item.price = price ? price : item.price;
          item.count = count ? count : item.count;
        }
      });

      writeData("fruit.json", fileData);
      res.writeHead(200, option);
      res.end(
        JSON.stringify({
          message: "Updated fruit",
        }),
      );
    });
  }

  /// DELETE FRUIT ///
  if (req.method === "DELETE" && req.url === "/delete_fruit/" + reqId) {
    const fruits = readData("fruit.json");
    const foundedFruit = fruits.find((item) => item.id === reqId);

    if (!foundedFruit) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "Fruit not found",
        }),
      );
    }

    const updatedFruits = fruits.filter((item) => item.id !== reqId);

    writeData("fruit.json", updatedStudents);
    fruits.forEach((item, index) => {
      if (item.id === reqId) fruits.splice(index, 1);
    });
    writeData("fruit.json", fruits);

    writeData("fruit.json", updatedFruits);
    res.writeHead(200, option);
    res.end(
      JSON.stringify({
        message: "Deleted fruit",
      }),
    );
  }

  ///////////////////////flowers///////////////////////
  ////// GET //////
  if (req.method === "GET" && req.url === "/get_all_flowers") {
    const flowers = readData("flower.json");

    res.writeHead(200, option);
    res.end(JSON.stringify(flowers));
  }

  ///// GET ONE /////
  if (req.method === "GET" && req.url === "/get_one_flower/" + reqId) {
    const flowers = readData("flower.json");

    const foundedFlower = flowers.find((item) => item.id === reqId);
    if (!foundedFlower) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "Flower not found",
        }),
      );
    }
    res.writeHead(200, option);
    res.end(JSON.stringify(foundedFlower));
  }

  ///// POST /////
  if (req.method === "POST" && req.url === "/add_flower") {
    req.on("data", (chunk) => {
      const { name, color, type } = JSON.parse(chunk);

      const fileData = readData("flower.json");
      fileData.push({
        id: v4(),
        name,
        color,
        type,
      });

      writeData("flower.json", fileData);
      res.writeHead(201, option);
      res.end(
        JSON.stringify({
          message: "Added new flower",
        }),
      );
    });
  }

  /////// PUT  /////
  if (req.method === "PUT" && req.url === "/update_flower/" + reqId) {
    req.on("data", (chunk) => {
      const { name, color, type } = JSON.parse(chunk);
      const fileData = readData("flower.json");

      const foundedFlower = fileData.find((f) => f.id === reqId);

      if (!foundedFlower) {
        res.writeHead(404, option);
        return res.end(
          JSON.stringify({
            message: "Flower not found",
          }),
        );
      }

      fileData.forEach((item) => {
        if (item.id === reqId) {
          item.name = name ? name : item.name;
          item.color = color ? color : item.color;
          item.type = type ? type : item.type;
        }
      });

      writeData("flower.json", fileData);
      res.writeHead(200, option);
      res.end(
        JSON.stringify({
          message: "Updated flower",
        }),
      );
    });
  }
  ///////////// teacher///////////////////
  if (req.method === "PUT" && req.url === "/update_ teacher/" + reqId) {
    req.on("data", (chunk) => {
      const { name, surname } = JSON.parse(chunk);
      const fileData = readData("teacher.json");

      const foundedFlower = fileData.find((f) => f.id === reqId);

      if (!foundedFlower) {
        res.writeHead(404, option);
        return res.end(
          JSON.stringify({
            message: "Flower not found",
          }),
        );
      }

      fileData.forEach((item) => {
        if (item.id === reqId) {
          item.name = name ? name : item.name;
          item.color = surname ? surname : item.surname;
        }
      });

      writeData("teacher.json", fileData);
      res.writeHead(200, option);
      res.end(
        JSON.stringify({
          message: "Updated teacher",
        }),
      );
    });
  }

  /// DELETE ///
  if (req.method === "DELETE" && req.url === "/delete_flower/" + reqId) {
    const flowers = readData("flower.json");

    const foundedFlower = flowers.find((item) => item.id === reqId);

    if (!foundedFlower) {
      res.writeHead(404, option);
      return res.end(
        JSON.stringify({
          message: "Flower not found",
        }),
      );
    }

    flowers.forEach((item, index) => {
      if (item.id === reqId) {
        flowers.splice(index, 1);
      }
    });

    writeData("flower.json", flowers);
    res.writeHead(200, option);
    res.end(
      JSON.stringify({
        message: "Deleted flower",
      }),
    );
  }
});

app.listen(3000, () => {
  console.log("Ishladi");
});
