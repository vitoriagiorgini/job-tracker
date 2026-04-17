"use client";

import Image from "next/image";
import { Button } from "./ui/button";
import { useState } from "react";

export default function ImageTabs() {
    const [activeTab, setActiveTab] =  useState("organize"); //organize, contratado, frames
    return (
    <section className="border-t bg-white py-8">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
           {/*tabs*/ }
           <div className="flex gap-2 justify-center mb-8">
            <Button onClick={() => setActiveTab("organize")} 
            className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors ${activeTab === "organize" ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}> Organize Candidaturas</Button>
            <Button onClick={() => setActiveTab("contratado")} className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors ${activeTab === "contratado" ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>Seja Contratado</Button>
            <Button onClick={() => setActiveTab("frames")} className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors ${activeTab === "frames" ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>Gerencie os frames </Button>
           </div>

           <div className="relative mx-auto max-w-5xl overflow-hidden rounded-lg border border-gray-200 shadow-lg">
            {activeTab === "organize" && (
              <Image src="/hero-images/hero1.png" 
              alt="Organize Candidaturas"
              width={1200}
              height={800}/>
            )}
           {activeTab === "contratado" && (
            <Image src="/hero-images/hero2.png" 
            alt="Seja Contratado" 
            width={1200} 
            height={800}/>
            )}

           {activeTab === "frames" && (
            <Image src="/hero-images/hero3.png" 
            alt="Gerencie os frames" 
            width={1200} 
            height={800}/>
          )}
           </div>

          </div>
        </div>

      </section>
    );
}