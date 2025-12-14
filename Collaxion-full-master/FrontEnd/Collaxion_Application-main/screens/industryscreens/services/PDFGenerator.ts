import { Platform } from 'react-native';

interface MoUData {
  title: string;
  university: string;
  companyName: string;
  department: string;
  type: string;
  duration: string;
  startDate: string;
  endDate: string;
  address: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  description?: string;
  industryPartner?: string;
  objectives: string[];
  terms: string[];
  status: string;
}

export class PDFGenerator {
  static generateMoUHTML(mouData: MoUData): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>MoU - ${mouData.title}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 40px;
            color: #193648;
            line-height: 1.6;
          }
          .header {
            text-align: center;
            margin-bottom: 40px;
            border-bottom: 2px solid #193648;
            padding-bottom: 20px;
          }
          .header h1 {
            color: #193648;
            font-size: 24px;
            margin: 0;
            text-transform: uppercase;
          }
          .header h2 {
            color: #2b5b94;
            font-size: 18px;
            margin: 10px 0;
          }
          .logos-container {
            display: flex;
            justify-content: space-around;
            align-items: center;
            margin: 30px 0;
            padding: 20px;
            background: #f8f9fa;
            border-radius: 10px;
            border: 2px dashed #193648;
          }
          .logo-section {
            text-align: center;
            flex: 1;
          }
          .logo-placeholder {
            width: 120px;
            height: 120px;
            border: 2px solid #193648;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 15px;
            background: white;
          }
          .handshake {
            font-size: 40px;
            margin: 0 30px;
          }
          .section {
            margin-bottom: 25px;
            page-break-inside: avoid;
          }
          .section-title {
            color: #193648;
            font-size: 16px;
            font-weight: bold;
            margin-bottom: 10px;
            padding-bottom: 5px;
            border-bottom: 2px solid #2b5b94;
          }
          .info-row {
            display: flex;
            margin-bottom: 8px;
            padding: 5px 0;
          }
          .label {
            font-weight: bold;
            min-width: 180px;
            color: #193648;
          }
          .value {
            flex: 1;
            color: #333;
          }
          .signature-section {
            margin-top: 50px;
            page-break-inside: avoid;
          }
          .signature-blocks {
            display: flex;
            justify-content: space-between;
            margin-top: 30px;
          }
          .signature-block {
            width: 45%;
            padding: 20px;
            border: 1px solid #193648;
            border-radius: 8px;
            background: #f8f9fa;
          }
          .signature-line {
            margin-top: 40px;
            border-top: 1px solid #000;
            width: 100%;
          }
          .footer {
            text-align: center;
            font-size: 10px;
            color: #666;
            margin-top: 40px;
            padding-top: 10px;
            border-top: 1px solid #ddd;
          }
          .page-break {
            page-break-before: always;
          }
          .badge {
            display: inline-block;
            background: #2b5b94;
            color: white;
            padding: 3px 10px;
            border-radius: 12px;
            font-size: 11px;
            margin-right: 8px;
            margin-bottom: 5px;
          }
          .watermark {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-45deg);
            font-size: 80px;
            color: rgba(0, 0, 0, 0.1);
            z-index: -1;
            font-weight: bold;
          }
        </style>
      </head>
      <body>
        <div class="watermark">MOU DRAFT</div>
        
        <div class="header">
          <h1>MEMORANDUM OF UNDERSTANDING</h1>
          <h2>${mouData.university} & ${mouData.companyName}</h2>
          <div style="margin-top: 10px;">
            <span class="badge">${mouData.type}</span>
            <span class="badge">${mouData.duration}</span>
            <span class="badge">${mouData.status}</span>
          </div>
        </div>

        <div class="logos-container">
          <div class="logo-section">
            <div class="logo-placeholder">
              <strong>${mouData.university.split(' ')[0]}</strong>
            </div>
            <h3 style="margin: 5px 0; color: #193648;">${mouData.university}</h3>
            <div style="font-size: 12px; color: #666;">University Partner</div>
          </div>
          <div class="handshake">🤝</div>
          <div class="logo-section">
            <div class="logo-placeholder">
              <strong>${mouData.companyName.split(' ')[0]}</strong>
            </div>
            <h3 style="margin: 5px 0; color: #193648;">${mouData.companyName}</h3>
            <div style="font-size: 12px; color: #666;">Industry Partner</div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">AGREEMENT DETAILS</div>
          <div class="info-row">
            <div class="label">Agreement Title:</div>
            <div class="value">${mouData.title}</div>
          </div>
          <div class="info-row">
            <div class="label">Agreement Type:</div>
            <div class="value">${mouData.type}</div>
          </div>
          <div class="info-row">
            <div class="label">Duration:</div>
            <div class="value">${mouData.duration}</div>
          </div>
          <div class="info-row">
            <div class="label">Effective Date:</div>
            <div class="value">${mouData.startDate} to ${mouData.endDate}</div>
          </div>
          <div class="info-row">
            <div class="label">University Department:</div>
            <div class="value">${mouData.department}</div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">COMPANY INFORMATION</div>
          <div class="info-row">
            <div class="label">Company Address:</div>
            <div class="value">${mouData.address}</div>
          </div>
          ${mouData.industryPartner ? `
          <div class="info-row">
            <div class="label">Industry Partner:</div>
            <div class="value">${mouData.industryPartner}</div>
          </div>
          ` : ''}
        </div>

        ${mouData.description ? `
        <div class="section">
          <div class="section-title">DESCRIPTION</div>
          <div style="padding: 10px; background: #f8f9fa; border-radius: 5px;">
            ${mouData.description}
          </div>
        </div>
        ` : ''}

        ${mouData.objectives && mouData.objectives.length > 0 ? `
        <div class="section">
          <div class="section-title">OBJECTIVES</div>
          <div style="padding: 10px;">
            <ol style="margin: 0; padding-left: 20px;">
              ${mouData.objectives.map((obj, index) => 
                `<li style="margin-bottom: 8px;">${obj}</li>`
              ).join('')}
            </ol>
          </div>
        </div>
        ` : ''}

        ${mouData.terms && mouData.terms.length > 0 ? `
        <div class="section">
          <div class="section-title">TERMS & CONDITIONS</div>
          <div style="padding: 10px;">
            <ul style="margin: 0; padding-left: 20px;">
              ${mouData.terms.map(term => 
                `<li style="margin-bottom: 8px; padding-left: 10px; position: relative;">
                  <span style="position: absolute; left: -15px; color: #2b5b94;">•</span>
                  ${term}
                </li>`
              ).join('')}
            </ul>
          </div>
        </div>
        ` : ''}

        <div class="section">
          <div class="section-title">CONTACT INFORMATION</div>
          <div class="info-row">
            <div class="label">Contact Person:</div>
            <div class="value">${mouData.contactPerson}</div>
          </div>
          <div class="info-row">
            <div class="label">Email:</div>
            <div class="value">${mouData.contactEmail}</div>
          </div>
          <div class="info-row">
            <div class="label">Phone:</div>
            <div class="value">${mouData.contactPhone}</div>
          </div>
        </div>

        <div class="page-break"></div>
        
        <div class="signature-section">
          <div class="section-title">SIGNATURES & APPROVALS</div>
          
          <div style="margin: 20px 0; padding: 15px; background: #fff8e1; border-radius: 5px; border: 1px solid #ffd54f;">
            <strong>Note:</strong> This MoU becomes effective upon signature by both parties.
          </div>

          <div class="signature-blocks">
            <div class="signature-block">
              <h4 style="margin: 0 0 20px 0; color: #193648; text-align: center;">FOR THE UNIVERSITY</h4>
              <div style="margin-bottom: 10px;">
                <strong>Name:</strong> _________________________________
              </div>
              <div style="margin-bottom: 10px;">
                <strong>Title:</strong> _________________________________
              </div>
              <div style="margin-bottom: 10px;">
                <strong>Department:</strong> ${mouData.department}
              </div>
              <div class="signature-line"></div>
              <div style="margin-top: 5px; text-align: center;">Signature</div>
              <div style="margin-top: 20px;">
                <strong>Date:</strong> ____________________
              </div>
            </div>

            <div class="signature-block">
              <h4 style="margin: 0 0 20px 0; color: #193648; text-align: center;">FOR THE COMPANY</h4>
              <div style="margin-bottom: 10px;">
                <strong>Name:</strong> _________________________________
              </div>
              <div style="margin-bottom: 10px;">
                <strong>Title:</strong> _________________________________
              </div>
              <div style="margin-bottom: 10px;">
                <strong>Company:</strong> ${mouData.companyName}
              </div>
              <div class="signature-line"></div>
              <div style="margin-top: 5px; text-align: center;">Signature</div>
              <div style="margin-top: 20px;">
                <strong>Date:</strong> ____________________
              </div>
            </div>
          </div>
        </div>

        <div class="footer">
          <div>Generated via Collaxion Application • ${new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</div>
          <div style="margin-top: 5px; font-size: 9px;">
            Document ID: MOU-${Date.now().toString().slice(-8)} • Version 1.0 • For official use only
          </div>
        </div>
      </body>
      </html>
    `;
  }
}