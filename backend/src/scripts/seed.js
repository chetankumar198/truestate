import mongoose from "mongoose";
import dotenv from "dotenv";
import csv from "csv-parser";
import fs from "fs";
import Sale from "../models/Sale.js";

dotenv.config();

function safeParseDate(value) {
  if (!value) return null;
  const d = new Date(value);
  if (isNaN(d.getTime())) return null;  // invalid date
  return d;
}

async function importData() {
  try {
    console.log("⏳ Connecting to database...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✔ DB Connected");

    console.log("⏳ Importing data in streaming mode...");

    let batch = [];
    const batchSize = 500;

    const stream = fs.createReadStream("dataset/sales.csv")
      .pipe(csv())
      .on("data", (row) => {
        const doc = {
          transactionId: row.transactionId || row.TransactionID || row["Transaction ID"],
          customerId: row.customerId || row.CustomerID || row["Customer ID"],
          customerName: row.customerName || row.CustomerName || row["Customer Name"],
          phoneNumber: row.phoneNumber || row.Phone || row["Phone Number"],
          gender: row.gender || row.Gender,
          age: row.age ? Number(row.age) : (row.Age ? Number(row.Age) : undefined),
          customerRegion: row.customerRegion || row["Customer Region"] || row.Region,
          customerType: row.customerType || row["Customer Type"],
          productId: row.productId || row.ProductID || row["Product ID"],
          productName: row.productName || row.ProductName || row["Product Name"],
          brand: row.brand || row.Brand,
          productCategory: row.productCategory || row["Product Category"],
          tags: row.tags ? row.tags.split(",").map(t => t.trim()) :
                (row.Tags ? row.Tags.split(",").map(t => t.trim()) : []),
          quantity: row.quantity ? Number(row.quantity) : (row.Quantity ? Number(row.Quantity) : 0),
          pricePerUnit: row.pricePerUnit ? Number(row.pricePerUnit) :
                        (row["Price per Unit"] ? Number(row["Price per Unit"]) : 0),
          discountPercentage: row.discountPercentage ? Number(row.discountPercentage) :
                              (row["Discount Percentage"] ? Number(row["Discount Percentage"]) : 0),
          totalAmount: row.totalAmount ? Number(row.totalAmount) :
                        (row["Total Amount"] ? Number(row["Total Amount"]) : 0),
          finalAmount: row.finalAmount ? Number(row.finalAmount) :
                        (row["Final Amount"] ? Number(row["Final Amount"]) : 0),
          date: safeParseDate(row.date || row.Date || row["Date"]),
          paymentMethod: row.paymentMethod || row["Payment Method"],
          orderStatus: row.orderStatus || row["Order Status"],
          deliveryType: row.deliveryType || row["Delivery Type"],
          storeId: row.storeId || row["Store ID"],
          storeLocation: row.storeLocation || row["Store Location"],
          salespersonId: row.salespersonId || row["Salesperson ID"],
          employeeName: row.employeeName || row["Employee Name"]
        };

        batch.push(doc);

        if (batch.length >= batchSize) {
          stream.pause(); // pause reading while we insert
          Sale.insertMany(batch, { ordered: false })
            .then(() => {
              batch = [];
              stream.resume();
            })
            .catch((err) => {
              console.error("❌ Batch insert error (continuing):", err?.message || err);
              batch = [];
              stream.resume();
            });
        }
      })
      .on("end", async () => {
        try {
          if (batch.length > 0) {
            await Sale.insertMany(batch, { ordered: false });
          }
          console.log("✔ Dataset Imported Successfully!");
        } catch (err) {
          console.error("❌ Final batch error:", err?.message || err);
        } finally {
          await mongoose.connection.close();
          process.exit(0);
        }
      })
      .on("error", (err) => {
        console.error("❌ Read stream error:", err);
        process.exit(1);
      });

  } catch (error) {
    console.error("❌ Import Error:", error);
    process.exit(1);
  }
}

importData();
