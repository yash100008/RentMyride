import React from "react";
import { downloadInvoice } from "../services/bookingService";

function Invoice({ bookingId }) {

    const handleDownload = async () => {
        try {
            const pdf = await downloadInvoice(bookingId);

            const url = window.URL.createObjectURL(
                new Blob([pdf], { type: "application/pdf" })
            );

            const link = document.createElement("a");
            link.href = url;
            link.download = `invoice-${bookingId}.pdf`;

            document.body.appendChild(link);
            link.click();

            link.remove();
            window.URL.revokeObjectURL(url);

        } catch (error) {
            console.error("Invoice download failed:", error);
            alert("Unable to download invoice");
        }
    };

    const handlePrint = async () => {
        try {
            const pdf = await downloadInvoice(bookingId);

            const url = window.URL.createObjectURL(
                new Blob([pdf], { type: "application/pdf" })
            );

            const printWindow = window.open(url, "_blank");

            if (!printWindow) {
                window.URL.revokeObjectURL(url);
                alert("Please allow pop-ups to print the invoice");
                return;
            }

            printWindow.addEventListener("load", () => {
                printWindow.print();
                window.URL.revokeObjectURL(url);
            });

        } catch (error) {
            console.error("Invoice printing failed:", error);
            alert("Unable to print invoice");
        }
    };

    return (
        <div className="flex gap-4 mt-4">

            <button
                onClick={handleDownload}
                className="bg-blue-600 text-white px-4 py-2 rounded"
            >
                Download Invoice
            </button>

            <button
                onClick={handlePrint}
                className="bg-green-600 text-white px-4 py-2 rounded"
            >
                Print Invoice
            </button>

        </div>
    );
}

export default Invoice;
