import { formatIDR } from "./utils";
import type { Order } from "./redis";

export function printReceipt(order: Order, branchName: string = "Coffeehouse Lab") {
  // Create a new window for printing
  const printWindow = window.open('', '_blank', 'width=400,height=600');
  
  if (!printWindow) {
    alert("Please allow popups to print receipts");
    return;
  }

  const isCash = (order as any).isPosOrder && !order.xenditInvoiceId;
  const xenditFee = isCash ? 0 : order.totalAmount * 0.00784;

  const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0);

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Receipt - ${order.orderNumber || order.id}</title>
      <style>
        body {
          font-family: 'Courier New', Courier, monospace;
          font-size: 12px;
          margin: 0;
          padding: 10px;
          width: 80mm; /* Standard thermal printer width */
          color: #000;
        }
        .text-center { text-align: center; }
        .text-right { text-align: right; }
        .font-bold { font-weight: bold; }
        .divider { border-bottom: 1px dashed #000; margin: 8px 0; }
        .solid-divider { border-bottom: 1px solid #000; margin: 8px 0; }
        .header { margin-bottom: 10px; }
        .header h2 { margin: 0 0 5px 0; font-size: 16px; }
        .header p { margin: 2px 0; }
        .logo { width: 110px; margin: 0 auto 10px; display: block; border-radius: 6px; }
        .qr-code { width: 100px; margin: 10px auto; display: block; }
        table { width: 100%; border-collapse: collapse; }
        td { vertical-align: top; padding: 2px 0; }
        .item-name { padding-left: 10px; }
        .toppings { padding-left: 20px; font-size: 10px; color: #333; }
        .totals-table { margin-top: 10px; }
        .totals-table td { padding: 3px 0; }
        .footer { margin-top: 20px; font-size: 10px; }
      </style>
    </head>
    <body>
      <div class="header text-center">
        <img src="/Logo/CoffehouseLab.jpg" alt="Coffeehouse Lab Logo" class="logo" />
        <h2>${branchName}</h2>
        <p>Receipt #: ${order.orderNumber || order.id}</p>
        <p>${new Date(order.createdAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</p>
      </div>

      <div class="divider"></div>
      
      <table>
        <tr>
          <td><strong>Guest:</strong></td>
          <td class="text-right">${order.customerName}</td>
        </tr>
        ${order.customerWhatsapp ? `
        <tr>
          <td><strong>Phone:</strong></td>
          <td class="text-right">${order.customerWhatsapp}</td>
        </tr>
        ` : ''}
        <tr>
          <td><strong>Status:</strong></td>
          <td class="text-right">${order.status}</td>
        </tr>
        <tr>
          <td><strong>Type:</strong></td>
          <td class="text-right">Sanctuary In-Store Pickup</td>
        </tr>
      </table>

      <div class="divider"></div>

      <table>
        ${order.items.map(item => `
          <tr>
            <td colspan="2" class="font-bold">${item.quantity}x ${item.productName}</td>
          </tr>
          <tr>
            <td class="item-name">${formatIDR(item.unitPrice)}</td>
            <td class="text-right">${formatIDR(item.unitPrice * item.quantity)}</td>
          </tr>
          ${item.selectedToppings && item.selectedToppings.length > 0 ? (
            item.productId === "bulk-box" ? `
              <tr>
                <td colspan="2" class="toppings font-bold mt-1">Tasting Box Selection:</td>
              </tr>
              ${item.selectedToppings.map(top => `
                <tr>
                  <td colspan="2" class="toppings pl-2">- ${top}</td>
                </tr>
              `).join('')}
            ` : `
              <tr>
                <td colspan="2" class="toppings">+ ${item.selectedToppings.join(', ')}</td>
              </tr>
            `
          ) : ''}
        `).join('')}
      </table>

      <div class="solid-divider"></div>

      <table class="totals-table">
        <tr>
          <td>Subtotal (${totalItems} ${totalItems === 1 ? 'item' : 'items'})</td>
          <td class="text-right">${formatIDR(order.subtotal)}</td>
        </tr>

        <tr>
          <td class="font-bold">TOTAL</td>
          <td class="text-right font-bold">${formatIDR(order.totalAmount)}</td>
        </tr>
      </table>

      <div class="divider"></div>
      
      <div class="footer text-center">
        <p><strong>Thank you for choosing Coffeehouse Lab!</strong></p>
        <p>Specialty Coffee Roasters & Sanctuaries</p>
        <p style="margin-top: 10px;">Scan below to explore our digital menu</p>
        <img src="/book-qr.png" alt="Book QR" class="qr-code" />
      </div>
      
      <script>
        window.onload = function() {
          setTimeout(function() {
            window.print();
            setTimeout(function() {
              window.close();
            }, 500);
          }, 500);
        };
      </script>
    </body>
    </html>
  `;

  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();
}
