import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const componentsDir = path.join(__dirname, "src", "components");

const files = fs.readdirSync(componentsDir);

files.forEach((file) => {
  if (file.endsWith(".tsx") && file !== "AboutMe.tsx") {
    const filePath = path.join(componentsDir, file);
    let content = fs.readFileSync(filePath, "utf-8");

    // Replace text colors for dark mode contrast
    content = content.replace(/text-slate-900/g, "text-white");
    content = content.replace(/text-slate-800/g, "text-slate-200");
    content = content.replace(/text-slate-700/g, "text-slate-300");
    content = content.replace(/text-slate-600/g, "text-slate-400");
    
    // Replace hover states
    content = content.replace(/hover:text-slate-900/g, "hover:text-white");
    content = content.replace(/hover:text-slate-800/g, "hover:text-slate-200");
    
    // Replace light mode backgrounds inside cards with dark glassmorphism
    content = content.replace(/bg-white\/80/g, "bg-white/5");
    content = content.replace(/bg-white /g, "bg-slate-900/50 ");
    content = content.replace(/"bg-white"/g, '"bg-slate-900/50"');
    
    // Specifically fix InstagramMockup solid white
    content = content.replace(/bg-white border-black\/10/g, "bg-slate-900 border-white/10");
    content = content.replace(/bg-white flex items-center/g, "bg-slate-900 flex items-center");
    
    // Adjust borders
    content = content.replace(/border-black\/5/g, "border-white/5");
    content = content.replace(/border-black\/10/g, "border-white/10");
    content = content.replace(/border-black\/20/g, "border-white/20");
    content = content.replace(/hover:border-black\/10/g, "hover:border-white/20");

    fs.writeFileSync(filePath, content, "utf-8");
  }
});

console.log("Dark theme transformation complete!");
