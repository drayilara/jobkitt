/* import puppeteer from "puppeteer";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { htmlContent } = await request.json();

    if (!htmlContent) {
      return NextResponse.json(
        { error: "HTML content is required" },
        { status: 400 }
      );
    }

    console.log("launching brower....")
    const browser = await puppeteer.launch();
    console.log("browser instance: ", browser)

    console.log("launching page... ")
    const page = await browser.newPage();
    console.log("page ", page)


    await page.setContent(htmlContent, { waitUntil: "networkidle0" });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
    });

    console.log("pdfBuffer: ", pdfBuffer)

    await browser.close();
    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
      },
    });
  } catch (error) {
    console.error("Error generating PDF:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
 */


import chromium from "chrome-aws-lambda";
import puppeteer from "puppeteer-core";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { htmlContent } = await request.json();

    if (!htmlContent) {
      return NextResponse.json(
        { error: "HTML content is required" },
        { status: 400 }
      );
    }

    console.log("launching browser....");
    const executablePath = await chromium.executablePath;

    const browser = await puppeteer.launch({
      args: chromium.args,
      executablePath,
      headless: true,
    });
    console.log("browser instance: ", browser);

    console.log("launching page...");
    const page = await browser.newPage();
    console.log("page ", page);

    await page.setContent(htmlContent, { waitUntil: "networkidle0" });

    /*
    // If you need the Paged.js polyfill logic, uncomment:
    await page.evaluate(async () => {
      await new Promise((resolve) => {
        if (window.Paged) {
          PagedPolyfill.preview().then(resolve);
        } else {
          resolve();
        }
      });
    });
    */

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
    });

    console.log("pdfBuffer: ", pdfBuffer);

    await browser.close();
    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
      },
    });
  } catch (error) {
    console.error("Error generating PDF:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
