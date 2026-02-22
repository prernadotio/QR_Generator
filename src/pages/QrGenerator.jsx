import React, { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import html2canvas from "html2canvas";
import "./QrGenerator.css";

const QrGenerator = () => {
  const [url, setUrl] = useState("");
  const [qrValue, setQrValue] = useState("");
  const previewRef = useRef(null);

  const generateQR = () => {
    if (!url.trim()) return;
    setQrValue(url);
  };

  const downloadCard = async () => {
    const canvas = await html2canvas(previewRef.current, {
      scale: 3, // high resolution
      backgroundColor: null,
    });

    const image = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = image;
    link.download = "qr-card.png";
    link.click();
  };

  return (
    <div className="qr-container">
      <div className="qr-card">
        <h1 className="qr-title">QR Code Generator</h1>

        <div className="qr-input-group">
          <input
            type="text"
            placeholder="Enter your link..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="qr-input"
          />
          <button onClick={generateQR} className="qr-generate-btn">
            Generate
          </button>
        </div>

        {qrValue && (
          <>
            <div className="download-preview" ref={previewRef}>
              <div className="inner-white-box">
                <QRCodeCanvas
                  value={qrValue}
                  size={220}
                  bgColor="#ffffff"
                  fgColor="#1f2937"
                  level="H"
                />
              </div>
              <p className="qr-url-preview">{qrValue}</p>
            </div>

            <div className="qr-actions">
              <button onClick={downloadCard} className="qr-download-btn">
                Download Card
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default QrGenerator;