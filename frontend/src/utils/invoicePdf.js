import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * generateInvoicePDF
 * Generates an actual PDF file using html2canvas and jsPDF.
 *
 * @param {Object} booking - The booking object from the API / context
 * @param {Object} currentUser - The logged-in user object
 */
export const generateInvoicePDF = (booking, currentUser = {}) => {
  const pgName     = booking.pg?.name     || booking.pgName    || 'PG Property';
  const pgAddress  = booking.pg?.address  || booking.location  || 'N/A';
  const tenantName = booking.user?.name   || booking.userName  || currentUser?.name  || 'Tenant';
  const tenantEmail= booking.user?.email  || booking.userEmail || currentUser?.email || 'N/A';
  const tenantPhone= booking.user?.phone  || currentUser?.phone || 'N/A';
  const roomType   = booking.roomType     || 'N/A';
  const monthlyRent = Number(booking.monthlyRent) || 9500;
  const deposit    = Number(booking.deposit)      || monthlyRent;
  const total      = monthlyRent + deposit;
  const moveIn     = booking.moveInDate   || 'N/A';
  const bookingDate= booking.bookingDate  || new Date().toISOString().split('T')[0];
  const bookingRef = booking.bookingReference || `BK-${String(booking.id).padStart(6, '0')}`;
  const payStatus  = booking.paymentStatus || 'Pending';
  const today      = new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'long', year:'numeric' });

  // Create an off-screen container
  const container = document.createElement('div');
  container.style.position = 'absolute';
  container.style.left = '-9999px';
  container.style.top = '0';
  container.style.width = '800px';
  container.style.background = '#ffffff';
  
  const html = `
  <div class="invoice" style="font-family: Arial, sans-serif; color: #1e293b; padding: 40px; border: 1px solid #e2e8f0; border-radius: 16px; background: #fff;">
    <div class="header" style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 32px; padding-bottom: 24px; border-bottom: 2px solid #e2e8f0;">
      <div class="brand" style="display: flex; align-items: center; gap: 12px;">
        <div class="brand-icon" style="width: 48px; height: 48px; background: #4f46e5; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #fff; font-size: 22px; font-weight: 800;">F</div>
        <div>
          <div class="brand-name" style="font-size: 22px; font-weight: 800; color: #1e293b;">FindMy<span style="color: #4f46e5;">PG</span></div>
          <div class="brand-sub" style="font-size: 12px; color: #64748b; margin-top: 2px;">${payStatus === 'Paid' ? 'Official Paid Rent Receipt' : 'Booking Invoice & Notice'}</div>
        </div>
      </div>
      <div class="invoice-meta" style="text-align: right;">
        <div class="invoice-num" style="font-size: 20px; font-weight: 700; color: #4f46e5;">Invoice #${bookingRef}</div>
        <div class="invoice-date" style="font-size: 13px; color: #64748b; margin-top: 4px;">Issued: ${today}</div>
        <div class="invoice-date" style="font-size: 13px; color: #64748b; margin-top: 4px;">Move-in: ${moveIn}</div>
        <div><span class="status-badge" style="display: inline-block; padding: 4px 14px; border-radius: 999px; font-size: 12px; font-weight: 700; margin-top: 8px; background: ${payStatus === 'Paid' ? '#dcfce7' : '#fef9c3'}; color: ${payStatus === 'Paid' ? '#15803d' : '#854d0e'}; border: 1px solid ${payStatus === 'Paid' ? '#86efac' : '#fde047'};">${payStatus === 'Paid' ? '✓ PAID' : '⏳ PAYMENT PENDING'}</span></div>
      </div>
    </div>

    <div class="parties" style="display: flex; gap: 24px; margin-bottom: 28px;">
      <div class="party-card" style="flex: 1; background: #f8fafc; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0;">
        <div class="party-label" style="font-size: 11px; font-weight: 700; color: #64748b; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 10px;">Tenant Details</div>
        <div class="party-name" style="font-size: 16px; font-weight: 700; color: #1e293b; margin-bottom: 4px;">${tenantName}</div>
        <div class="party-info" style="font-size: 13px; color: #64748b; line-height: 1.6;">
          ${tenantEmail}<br/>
          ${tenantPhone !== 'N/A' ? tenantPhone : ''}
        </div>
      </div>
      <div class="party-card" style="flex: 1; background: #f8fafc; border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0;">
        <div class="party-label" style="font-size: 11px; font-weight: 700; color: #64748b; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 10px;">Property Details</div>
        <div class="party-name" style="font-size: 16px; font-weight: 700; color: #1e293b; margin-bottom: 4px;">${pgName}</div>
        <div class="party-info" style="font-size: 13px; color: #64748b; line-height: 1.6;">${pgAddress}</div>
      </div>
    </div>

    <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
      <thead style="background: #f1f5f9;">
        <tr>
          <th style="padding: 12px 16px; text-align: left; font-size: 12px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">Description</th>
          <th style="padding: 12px 16px; text-align: left; font-size: 12px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">Room Type</th>
          <th style="padding: 12px 16px; text-align: left; font-size: 12px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">Move-in Date</th>
          <th style="padding: 12px 16px; text-align: right; font-size: 12px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="padding: 14px 16px; font-size: 14px; border-bottom: 1px solid #f1f5f9;">Refundable Security Deposit</td>
          <td style="padding: 14px 16px; font-size: 14px; border-bottom: 1px solid #f1f5f9;">${roomType}</td>
          <td style="padding: 14px 16px; font-size: 14px; border-bottom: 1px solid #f1f5f9;">${moveIn}</td>
          <td style="padding: 14px 16px; font-size: 14px; border-bottom: 1px solid #f1f5f9; text-align:right;">₹${deposit.toLocaleString('en-IN')}</td>
        </tr>
        <tr>
          <td style="padding: 14px 16px; font-size: 14px; border-bottom: 1px solid #f1f5f9;">Advance Monthly Rent</td>
          <td style="padding: 14px 16px; font-size: 14px; border-bottom: 1px solid #f1f5f9;">${roomType}</td>
          <td style="padding: 14px 16px; font-size: 14px; border-bottom: 1px solid #f1f5f9;">${bookingDate}</td>
          <td style="padding: 14px 16px; font-size: 14px; border-bottom: 1px solid #f1f5f9; text-align:right;">₹${monthlyRent.toLocaleString('en-IN')}</td>
        </tr>
        <tr class="total-row" style="background: #eff6ff;">
          <td colspan="3" style="padding: 14px 16px; font-size: 16px; font-weight: 700; color: #1e40af; border-bottom: none; border-radius: 8px 0 0 8px; text-align:right;">${payStatus === 'Paid' ? 'Total Amount Paid' : 'Total Amount Payable / Due'}</td>
          <td style="padding: 14px 16px; font-size: 16px; font-weight: 700; color: #1e40af; border-bottom: none; border-radius: 0 8px 8px 0; text-align:right;">₹${total.toLocaleString('en-IN')}</td>
        </tr>
      </tbody>
    </table>

    <div class="footer" style="display: flex; justify-content: space-between; align-items: center; margin-top: 32px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
      <div class="footer-note" style="font-size: 12px; color: #94a3b8;">
        Thank you for choosing FindMyPG!<br/>
        For support: support@findmypg.com | +91 1800-123-4567
      </div>
      <div class="footer-sig" style="text-align: right; font-size: 13px; font-weight: 600; color: #4f46e5;">
        FindMyPG Platform<br/>
        <span style="font-size:11px;color:#94a3b8;">Authorised Digital Receipt</span>
      </div>
    </div>
  </div>`;

  container.innerHTML = html;
  document.body.appendChild(container);

  html2canvas(container, { scale: 2 }).then(canvas => {
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Invoice_${bookingRef}.pdf`);
    
    document.body.removeChild(container);
  }).catch(err => {
    console.error("Error generating PDF", err);
    document.body.removeChild(container);
  });
};
