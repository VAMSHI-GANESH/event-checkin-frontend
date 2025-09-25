import React from "react";
import { QRCodeSVG } from "qrcode.react";

const QRCodeDisplay = ({ userId }) => (
  <div className="bg-gray-100 p-4 rounded-lg inline-block">
    <div className="w-48 h-48 bg-white p-2 rounded-md shadow-inner flex items-center justify-center">
      {userId ? (
        <QRCodeSVG value={userId} size={180} />
      ) : (
        <p className="text-sm font-mono text-center break-all text-gray-700">
          QR CODE
        </p>
      )}
    </div>
  </div>
);

export default QRCodeDisplay;
