"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function QuotePage() {
  const router = useRouter();
  const [selectedBaseMaterial, setSelectedBaseMaterial] = useState("FR4");
  const [selectedLayers, setSelectedLayers] = useState(2);
  const [dimensions, setDimensions] = useState({ width: 50, height: 40 });
  const [quantity, setQuantity] = useState(5);
  const [selectedDesign, setSelectedDesign] = useState(1);
  const [selectedDeliveryFormat, setSelectedDeliveryFormat] = useState("Single PCB");
  const [selectedPcbThickness, setSelectedPcbThickness] = useState("1.6");
  const [selectedMaskColor, setSelectedMaskColor] = useState("Green");
  const [selectedFinish, setSelectedFinish] = useState("HASL Finish");
  const [selectedCopperThickness, setSelectedCopperThickness] = useState("1 oz (35 um)");
  const [selectedShipping, setSelectedShipping] = useState("standard");
  const [file, setFile] = useState<File | null>(null);
  
  // Calculate price
  const basePrice = 5;
  const layerPrice = selectedLayers * 2;
  const sizePrice = (dimensions.width * dimensions.height) / 200;
  const quantityPrice = quantity * 0.5;
  
  const subtotal = basePrice + layerPrice + sizePrice + quantityPrice;
  const nreCost = 10;
  const gst = (subtotal + nreCost) * 0.18;
  const shippingCost = selectedShipping === "standard" ? 5 : 10;
  const totalCost = subtotal + nreCost + gst + shippingCost;
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };
  
  const handleSaveToCart = () => {
    // In a real app, save to cart functionality would go here
    if (!file) {
      alert("Please upload a Gerber file to proceed.");
      return;
    }
    
    router.push("/confirmation");
  };
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-28 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Your Instant Quotation Process Made Easy!
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Our Streamlined Process Ensures Instant, Accurate Quotations For Your Project.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column - File Upload and Specs */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  File Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md">
                    <p className="text-sm text-gray-500 dark:text-gray-400">File Format</p>
                    <p className="font-medium text-gray-900 dark:text-white">Zip</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Size Limit</p>
                    <p className="font-medium text-gray-900 dark:text-white">50MB or less</p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <a 
                    href="#"
                    className="text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 underline text-sm"
                  >
                    Sample File Download
                  </a>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md flex items-center mb-4">
                  <div className="mr-3 bg-amber-100 dark:bg-amber-900/20 rounded-full p-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600 dark:text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Your File Is Secure And Confidential.
                  </p>
                </div>
                
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    Gerber File Upload
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    Choose from files | Drag and drop the file
                  </p>
                  <input
                    type="file"
                    accept=".zip"
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md cursor-pointer"
                  >
                    Choose File
                  </label>
                  {file && (
                    <div className="mt-4 text-sm text-gray-700 dark:text-gray-300">
                      Selected: {file.name}
                    </div>
                  )}
                </div>
              </div>
              
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Board Specifications
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Base Material
                    </label>
                    <select
                      value={selectedBaseMaterial}
                      onChange={(e) => setSelectedBaseMaterial(e.target.value)}
                      className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    >
                      <option value="FR4">FR4</option>
                      <option value="Aluminum">Aluminum</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Layers
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {[2, 4, 6, 8, 10, 12, 14, 18, 20, 22].map((layer) => (
                        <button
                          key={layer}
                          type="button"
                          onClick={() => setSelectedLayers(layer)}
                          className={`px-4 py-2 text-sm font-medium rounded-md ${
                            selectedLayers === layer
                              ? "bg-blue-600 text-white"
                              : "bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
                          }`}
                        >
                          {layer}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Dimensions (mm)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={dimensions.width}
                        onChange={(e) => setDimensions({ ...dimensions, width: Number(e.target.value) })}
                        className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        placeholder="Width"
                      />
                      <span className="flex items-center text-gray-500 dark:text-gray-400">x</span>
                      <input
                        type="number"
                        value={dimensions.height}
                        onChange={(e) => setDimensions({ ...dimensions, height: Number(e.target.value) })}
                        className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        placeholder="Height"
                      />
                      <span className="flex items-center text-gray-500 dark:text-gray-400">mm</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Quantity
                    </label>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Discrete Design
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {[1, 2, 3, 4, 5].map((design) => (
                        <button
                          key={design}
                          type="button"
                          onClick={() => setSelectedDesign(design)}
                          className={`px-4 py-2 text-sm font-medium rounded-md ${
                            selectedDesign === design
                              ? "bg-blue-600 text-white"
                              : "bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
                          }`}
                        >
                          {design}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Delivery Format
                    </label>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedDeliveryFormat("Single PCB")}
                        className={`px-4 py-2 text-sm font-medium rounded-md ${
                          selectedDeliveryFormat === "Single PCB"
                            ? "bg-blue-600 text-white"
                            : "bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
                        }`}
                      >
                        Single PCB
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedDeliveryFormat("Panel By Customer")}
                        className={`px-4 py-2 text-sm font-medium rounded-md ${
                          selectedDeliveryFormat === "Panel By Customer"
                            ? "bg-blue-600 text-white"
                            : "bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
                        }`}
                      >
                        Panel By Customer
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedDeliveryFormat("Panel By ZapCircuits")}
                        className={`px-4 py-2 text-sm font-medium rounded-md ${
                          selectedDeliveryFormat === "Panel By ZapCircuits"
                            ? "bg-blue-600 text-white"
                            : "bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
                        }`}
                      >
                        Panel By ZapCircuits
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      PCB Thickness (mm)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {["0.4", "0.8", "1.2", "1.6", "2.0", "2.4"].map((thickness) => (
                        <button
                          key={thickness}
                          type="button"
                          onClick={() => setSelectedPcbThickness(thickness)}
                          className={`px-4 py-2 text-sm font-medium rounded-md ${
                            selectedPcbThickness === thickness
                              ? "bg-blue-600 text-white"
                              : "bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
                          }`}
                        >
                          {thickness}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Mask Color
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { name: "Green", color: "bg-green-500" },
                        { name: "White", color: "bg-white border border-gray-300" },
                        { name: "Red", color: "bg-red-500" },
                        { name: "Blue", color: "bg-blue-500" },
                        { name: "Black", color: "bg-black" },
                      ].map((color) => (
                        <button
                          key={color.name}
                          type="button"
                          onClick={() => setSelectedMaskColor(color.name)}
                          className={`px-4 py-2 text-sm font-medium rounded-md flex items-center ${
                            selectedMaskColor === color.name
                              ? "bg-blue-600 text-white"
                              : "bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
                          }`}
                        >
                          <span className={`w-3 h-3 rounded-full ${color.color} mr-2`}></span>
                          {color.name}
                        </button>
                      ))}
                    </div>
                  </div>
                  
<div>
  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
    PCB Finish
  </label>
  <div className="flex flex-wrap gap-2">
    <button
      type="button"
      onClick={() => setSelectedFinish("HASL Finish")}
      className={`px-4 py-2 text-sm font-medium rounded-md ${
        selectedFinish === "HASL Finish"
          ? "bg-blue-600 text-white"
          : "bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
      }`}
    >
      HASL Finish
    </button>
    <button
      type="button"
      onClick={() => setSelectedFinish("ENIG Finish")}
      className={`px-4 py-2 text-sm font-medium rounded-md ${
        selectedFinish === "ENIG Finish"
          ? "bg-blue-600 text-white"
          : "bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
      }`}
    >
      ENIG Finish
    </button>
  </div>
</div>

<div>
  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
    Copper Thickness
  </label>
  <div className="flex flex-wrap gap-2">
    <button
      type="button"
      onClick={() => setSelectedCopperThickness("1 oz (35 um)")}
      className={`px-4 py-2 text-sm font-medium rounded-md ${
        selectedCopperThickness === "1 oz (35 um)"
          ? "bg-blue-600 text-white"
          : "bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
      }`}
    >
      1 oz (35 um)
    </button>
    <button
      type="button"
      onClick={() => setSelectedCopperThickness("2 oz (70 um)")}
      className={`px-4 py-2 text-sm font-medium rounded-md ${
        selectedCopperThickness === "2 oz (70 um)"
          ? "bg-blue-600 text-white"
          : "bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
      }`}
    >
      2 oz (70 um)
    </button>
  </div>
</div>

<div>
  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
    Shipping Method
  </label>
  <div className="flex flex-wrap gap-2">
    <button
      type="button"
      onClick={() => setSelectedShipping("standard")}
      className={`px-4 py-2 text-sm font-medium rounded-md ${
        selectedShipping === "standard"
          ? "bg-blue-600 text-white"
          : "bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
      }`}
    >
      Standard Shipping
    </button>
    <button
      type="button"
      onClick={() => setSelectedShipping("express")}
      className={`px-4 py-2 text-sm font-medium rounded-md ${
        selectedShipping === "express"
          ? "bg-blue-600 text-white"
          : "bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
      }`}
    >
      Express Shipping
    </button>
  </div>
</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column - Price Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 sticky top-28">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Price Summary
              </h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Base Price:</span>
                  <span className="text-gray-900 dark:text-white">${basePrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Layer Cost:</span>
                  <span className="text-gray-900 dark:text-white">${layerPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Size Cost:</span>
                  <span className="text-gray-900 dark:text-white">${sizePrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Quantity Cost:</span>
                  <span className="text-gray-900 dark:text-white">${quantityPrice.toFixed(2)}</span>
                </div>
                <div className="border-t pt-3 flex justify-between">
                  <span className="font-medium text-gray-700 dark:text-gray-300">Subtotal:</span>
                  <span className="font-medium text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">NRE Cost:</span>
                  <span className="text-gray-900 dark:text-white">${nreCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">GST (18%):</span>
                  <span className="text-gray-900 dark:text-white">${gst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Shipping:</span>
                  <span className="text-gray-900 dark:text-white">${shippingCost.toFixed(2)}</span>
                </div>
                <div className="border-t pt-3 flex justify-between">
                  <span className="font-semibold text-gray-700 dark:text-gray-300">Total:</span>
                  <span className="font-semibold text-blue-600">${totalCost.toFixed(2)}</span>
                </div>
              </div>
              
              <button
                onClick={handleSaveToCart}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
