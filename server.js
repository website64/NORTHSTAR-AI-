import express from "express";
import OpenAI from "openai";
import rateLimit from "express-rate-limit";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
dotenv.config();
const app=express(), port=Number(process.env.PORT||3000);
const dir=path.dirname(fileURLToPath(import.meta.url));
app.disable("x-powered-by");
app.use(express.json({limit:"32kb"}));
app.use("/api/",rateLimit({windowMs:60000,limit:20,standardHeaders:"draft-7",legacyHeaders:false}));
const client=process.env.OPENAI_API_KEY?new OpenAI({apiKey:process.env.OPENAI_API_KEY}):null;
app.get("/api/health",(_req,res)=>res.json({ok:true,aiConfigured:Boolean(client)}));
app.post("/api/chat",async(req,res)=>{
 const message=req.body?.message;
 if(typeof message!=="string"||!message.trim())return res.status(400).json({error:"A non-empty message is required."});
 if(message.length>12000)return res.status(413).json({error:"Message too long."});
 if(!client)return res.status(503).json({error:"Live AI is not configured on the server."});
 try{
  const response=await client.responses.create({
   model:process.env.OPENAI_MODEL||"gpt-6.2-sol",
   instructions:"You are Northstar, a careful learning and professional-work assistant. Explain clearly at the requested level, structure complex answers, be transparent about uncertainty, never invent sources or facts, and encourage verification for high-stakes decisions. Do not claim to have read files or browsed unless their contents are actually provided.",
   input:message
  });
  res.json({answer:response.output_text});
 }catch(err){console.error("AI request failed:",err?.message||err);res.status(502).json({error:"The AI service could not complete that request. Try again."});}
});
app.use(express.static(path.join(dir,"public")));
app.get("*",(_req,res)=>res.sendFile(path.join(dir,"public","index.html")));
app.listen(port,()=>console.log(`Northstar running at http://localhost:${port} | Live AI: ${Boolean(client)}`));
