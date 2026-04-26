const express = require("express")
const session = require("express-session")
const path = require("path")
const mongoose = require("mongoose")
const bodyParser = require("body-parser")

const app = express()
const PORT = process.env.PORT || 3000

// Import routes
const adminRoutes = require("./routes/admin")
const bookingRoutes = require("./routes/booking")
const scheduleRoutes = require("./routes/schedule")
const apiRoutes = require("./routes/api")

// MongoDB connection (optional - can use JSON file instead)
mongoose
  .connect("mongodb://localhost:27017/yeabcine", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .catch(() => {
    console.log("MongoDB not connected, using JSON file storage")
  })

// Middleware
app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())
app.use(express.static(path.join(__dirname, "public")))

// Session configuration
app.use(
  session({
    secret: "yeabcine-secret-key",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false },
  }),
)

// Set EJS as templating engine
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))

// Routes
app.use("/admin", adminRoutes)
app.use("/book", bookingRoutes)
app.use("/schedule", scheduleRoutes)
app.use("/api", apiRoutes)

// Homepage route
app.get("/", (req, res) => {
  res.render("index", {
    title: "YeabCine - The Best Cinema in Town",
    page: "home",
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`YeabCine server running on http://localhost:${PORT}`)
})
