import React, { useContext, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  Platform,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import DateTimePicker from '@react-native-community/datetimepicker';
import * as Print from 'expo-print';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { DashboardContext } from "../components/DashboardProvider";
import { Header } from "../components/Header";
import { COLORS } from "../constants/colors";
import { styles } from "../constants/styles";

export const CreateMoUScreen: React.FC = () => {
  const navigation = useNavigation();
  const { addMoU, userProfile } = useContext(DashboardContext)!;
  const [loading, setLoading] = useState(false);
  const [generatingPDF, setGeneratingPDF] = useState(false);
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [showDatePickerModal, setShowDatePickerModal] = useState(false);
  const [showPDFModal, setShowPDFModal] = useState(false);
  const [currentDateType, setCurrentDateType] = useState<'start' | 'end'>('start');
  const [tempDate, setTempDate] = useState(new Date());
  const [createdMoUData, setCreatedMoUData] = useState(null);
  
  const [formData, setFormData] = useState({
    university: "Riphah International University",
    dept: "",
    type: "",
    duration: "1 Year",
    title: "",
    description: "",
    objectives: "",
    terms: "",
    contactPerson: "",
    contactEmail: "",
    contactPhone: "",
    companyName: "",
    startDate: new Date(),
    endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
    address: "",
    industryPartner: "",
    status: "Draft",
    category: "draft"
  });

  const universityLogos = {
    "Riphah International University": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAA3lBMVEX///8YRHTDw8PH0dz7+/vGxsbMzMzAwMDIyMjQ0NAAM2oAKWTU1NQAJ2MUQnMlTXvy8vIANWvf39/29vYAOm4AMWrl5eXW3ubx9Pfu7u7Z2dnjmgC5xdMAO27j4+NbdpdpgJ6FmbE/Y4vj6O7d4+qWqL16jKezv86hscQAH2LkoCHloSW0wM+ls8TjlwD88+Ty0oD9+fE8Xob33rnwyo/02a356tFTbpGDlq8tUX3twHbqtFrsu2v02aznpzb78N7orEcAAFfvx4bj07Xxzpbnkqj/45cYAGFwADlkAGl6stjuXAAATNElquate5rIFh5gRFFE+RBQMIKIGhOSSNoiTTbJzW27d///wTuzQMw2Wbr9v92Q9OH9njYImGdeTveZGUBIixYtWjRo0qJFixYtWrRo0WLTmvie9jf+7nRXQcuzRvJUcxy3j2/Wtn1/Vy3N2veEUSci7PDPDyP0n1/snAtjr7f/r4+riYPh42U51/++/OfOv309vNn/t2t/6nz7Njt89+Oduzd3u7//tjt8b+H+Md++/cPP/+vp7s2ZnXy9e/N69/PPm/s3v9/bE0fR5/rPx9e///ndw5nu/P34/Zvz/oe9Lwhj3s3xtL7/+399HTn/Jc5f0vvwn7f//svdn3V/5Dtnv//04+Pr28/u7u7x8f2P29u3Dz9+fHzz77ePj493d5vj/ubM39/89re715//eD/cv//r5vbh/f/P97++//3pw9/uIVDgo8f7u4efd7+8//njzfcf7x9+vH/3+Lj/6ccf/3uXkvbr4u3ut+3t/d3j7rfN7Yfdvz0+bI+fef7y+dvdzW+X1/X+5vnp7sO3u/0/fzx9e3N3+/H7hyebs7/Zf719fvq82R/W+/1xs3n+vHk+rvfrw+G4v/+w369Ph/36+fiwXj9vTk8HwkI/Pz1sTg/P5D939x8fHgj8yvpvd/fv3u3+63d3t//2f2++f799eHe+/75dbW59d//u9m5z9x9P99vnu/2nZ5v9+e720/7h7entvwj8jx82h/2Hp0//zw8h9H9f+ru+vn18e/tm/+H3d7/vP/7fDwF+5f3t7b/u/vuHu93z4ebzf9zdb37/y//yb+H+D91df7Pb7j7e7ja/fw745n/4+fSPu//+/Ps/7t2+fPrl35+vyfsn+/4X+a+l/uufD9t/1/3x316/9b+d/s+Pd0+Pu79/2T3+f8NfH36P+E/3//nd4+8fv9798uvHd+9+fbz7zx/v3n++f7h7+PHL7ef73959/uXu4fP7hw8/Pj98+vTu/vPnm++fd8fz6XS6fzg+Hz49H0/334+H46f14XQ8rU/7w2F/2O+P+4f94XA4np73j3u+Oj4cj/vjs/iP3f8Pc/Vstg==",
    "NUST University": "https://upload.wikimedia.org/wikipedia/en/thumb/7/7f/National_University_of_Sciences_and_Technology_logo.png/220px-National_University_of_Sciences_and_Technology_logo.png",
    "LUMS University": "https://upload.wikimedia.org/wikipedia/en/thumb/1/19/LUMS_logo.png/220px-LUMS_logo.png",
    "Other": "https://ui-avatars.com/api/?name=University&background=193648&color=fff&size=256"
  };

  const formatDate = (date) => {
    if (!date) return "Select Date";
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${day}/${month}/${year}`;
  };

  const openDatePicker = (type: 'start' | 'end') => {
    setCurrentDateType(type);
    setTempDate(formData[type === 'start' ? 'startDate' : 'endDate']);
    
    if (Platform.OS === 'ios') {
      setShowDatePickerModal(true);
    } else {
      if (type === 'start') {
        setShowStartDatePicker(true);
      } else {
        setShowEndDatePicker(true);
      }
    }
  };

  const handleDateConfirm = () => {
    if (currentDateType === 'start') {
      setFormData({...formData, startDate: tempDate});
    } else {
      setFormData({...formData, endDate: tempDate});
    }
    setShowDatePickerModal(false);
  };

  const formatDateForBackend = (date) => {
    if (!date) {
      const today = new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, '0');
      const day = String(today.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    }
    
    const d = new Date(date);
    if (isNaN(d.getTime())) {
      const today = new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, '0');
      const day = String(today.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    }
    
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const formatDateForDisplay = (date) => {
    if (!date) return "";
    const d = new Date(date);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return d.toLocaleDateString('en-US', options);
  };

  // Generate HTML for PDF - UPDATED with formal design
  const generateHTMLForPDF = (data) => {
    const processTextToArray = (text) => {
      if (!text && text !== "") return [];
      if (Array.isArray(text)) return text;
      
      const str = String(text).trim();
      if (!str) return [];
      
      return str
        .split('\n')
        .filter(line => {
          const lineTrimmed = line.trim();
          return lineTrimmed !== '' && lineTrimmed !== '•';
        })
        .map(line => line.replace(/^[•\-]\s*/, '').trim())
        .filter(line => line !== '');
    };

    const objectivesList = processTextToArray(data.objectives);
    const termsList = processTextToArray(data.terms);

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${data.title || 'Memorandum of Understanding'}</title>
        <style>
          body {
            font-family: 'Helvetica', 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 210mm;
            margin: 0 auto;
            padding: 0;
            background-color: #fff;
          }
          
          /* Cover Page Styles */
          .cover-page {
            page-break-after: always;
            height: 297mm;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 40mm 20mm;
            text-align: center;
          }
          
          .cover-title {
            color: #193648;
            font-size: 28px;
            font-weight: bold;
            margin-bottom: 40px;
            text-transform: uppercase;
            letter-spacing: 1px;
          }
          
          .logos-container {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 50px;
            margin: 60px 0;
          }
          
          .logo-wrapper {
            display: flex;
            flex-direction: column;
            align-items: center;
            width: 200px;
          }
          
          .logo-placeholder {
            width: 120px;
            height: 120px;
            border: 2px solid #193648;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 15px;
            background: #f8f9fa;
          }
          
          .handshake-symbol {
            font-size: 60px;
            color: #193648;
            margin: 0 20px;
          }
          
          .partner-name {
            font-size: 16px;
            font-weight: bold;
            color: #193648;
            margin-top: 10px;
          }
          
          .partner-type {
            font-size: 12px;
            color: #666;
            margin-top: 5px;
          }
          
          .cover-details {
            margin-top: 60px;
            text-align: center;
            border-top: 2px solid #193648;
            padding-top: 30px;
            width: 100%;
          }
          
          .detail-row {
            margin: 10px 0;
            font-size: 14px;
          }
          
          .detail-label {
            font-weight: bold;
            color: #193648;
          }
          
          /* Content Page Styles */
          .content-page {
            padding: 25mm;
          }
          
          .content-header {
            text-align: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 2px solid #193648;
          }
          
          .content-title {
            color: #193648;
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 10px;
          }
          
          .content-subtitle {
            color: #666;
            font-size: 14px;
            font-style: italic;
          }
          
          .section {
            margin-bottom: 30px;
            page-break-inside: avoid;
          }
          
          .section-title {
            color: #193648;
            font-size: 18px;
            font-weight: bold;
            margin-bottom: 15px;
            padding-bottom: 5px;
            border-bottom: 1px solid #eee;
          }
          
          .section-number {
            background: #193648;
            color: white;
            padding: 2px 8px;
            border-radius: 4px;
            margin-right: 10px;
          }
          
          .info-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
            margin-bottom: 25px;
          }
          
          .info-item {
            margin-bottom: 15px;
          }
          
          .info-label {
            font-weight: bold;
            color: #193648;
            font-size: 13px;
            margin-bottom: 5px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          
          .info-value {
            font-size: 14px;
            color: #333;
            padding-left: 15px;
          }
          
          .bullet-list {
            margin-left: 20px;
            list-style-type: none;
          }
          
          .bullet-list li {
            margin-bottom: 10px;
            position: relative;
            padding-left: 20px;
          }
          
          .bullet-list li:before {
            content: "•";
            position: absolute;
            left: 0;
            color: #193648;
            font-weight: bold;
          }
          
          .paragraph {
            margin-bottom: 15px;
            text-align: justify;
            line-height: 1.8;
          }
          
          .signature-section {
            margin-top: 80px;
            padding-top: 30px;
            border-top: 2px solid #193648;
            page-break-inside: avoid;
          }
          
          .signature-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 60px;
            margin-top: 40px;
          }
          
          .signature-box {
            min-height: 150px;
            position: relative;
          }
          
          .signature-line {
            border-top: 1px solid #333;
            margin-top: 80px;
            width: 100%;
          }
          
          .signature-details {
            margin-top: 20px;
            font-size: 14px;
          }
          
          .signature-details p {
            margin: 8px 0;
          }
          
          .footer {
            margin-top: 60px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            font-size: 11px;
            color: #666;
            text-align: center;
          }
          
          .footer-note {
            font-style: italic;
            margin-top: 10px;
            font-size: 10px;
          }
          
          .page-break {
            page-break-before: always;
          }
          
          .watermark {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-45deg);
            font-size: 120px;
            color: rgba(25, 54, 72, 0.05);
            z-index: -1;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 20px;
          }
          
          @media print {
            body {
              padding: 0;
            }
            
            .cover-page {
              height: 297mm;
            }
            
            .page-break {
              page-break-before: always;
            }
          }
        </style>
      </head>
      <body>
        <!-- Cover Page -->
        <div class="cover-page">
          <div class="watermark">MOU</div>
          
          <h1 class="cover-title">MEMORANDUM OF UNDERSTANDING</h1>
          
          <div class="logos-container">
            <div class="logo-wrapper">
              <div class="logo-placeholder">
                <div style="text-align: center;">
                  <div style="font-size: 14px; font-weight: bold; color: #193648;">${data.companyName || 'INDUSTRY'}</div>
                  <div style="font-size: 12px; color: #666; margin-top: 5px;">LOGO</div>
                </div>
              </div>
              <div class="partner-name">${data.companyName || 'Industry Partner'}</div>
              <div class="partner-type">Industry Partner</div>
            </div>
            
            <div class="handshake-symbol">🤝</div>
            
            <div class="logo-wrapper">
              <div class="logo-placeholder">
                <div style="text-align: center;">
                  <div style="font-size: 14px; font-weight: bold; color: #193648;">${data.university || 'UNIVERSITY'}</div>
                  <div style="font-size: 12px; color: #666; margin-top: 5px;">LOGO</div>
                </div>
              </div>
              <div class="partner-name">${data.university || 'Academic Partner'}</div>
              <div class="partner-type">Academic Partner</div>
            </div>
          </div>
          
          <div class="cover-details">
            <div class="detail-row">
              <span class="detail-label">Agreement Title:</span>
              <span> ${data.title || '—'}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Agreement Type:</span>
              <span> ${data.type || data.collaborationType || '—'}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Effective Period:</span>
              <span> ${formatDateForDisplay(data.startDate)} – ${formatDateForDisplay(data.endDate)}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Duration:</span>
              <span> ${data.duration || '—'}</span>
            </div>
            ${data.industryPartner ? `
            <div class="detail-row">
              <span class="detail-label">Specific Partner:</span>
              <span> ${data.industryPartner}</span>
            </div>
            ` : ''}
            ${data.department || data.dept ? `
            <div class="detail-row">
              <span class="detail-label">Department:</span>
              <span> ${data.department || data.dept}</span>
            </div>
            ` : ''}
          </div>
        </div>
        
        <!-- Content Page 1 -->
        <div class="content-page">
          <div class="content-header">
            <h2 class="content-title">MEMORANDUM OF UNDERSTANDING (MOU)</h2>
            <div class="content-subtitle">
              Formal Agreement Between ${data.university || 'the University'} and ${data.companyName || 'the Industry Partner'}
            </div>
          </div>
          
          <div class="section">
            <div class="paragraph">
              This Memorandum of Understanding (MOU) is made and entered into by and between <strong>${data.university || 'the University'}</strong> (hereinafter referred to as "the University") and <strong>${data.companyName || 'the Industry Partner'}</strong> (hereinafter referred to as "the Industry").
            </div>
            
            <div class="paragraph">
              <strong>Reference:</strong> ${data.title || '—'} | Type: ${data.type || data.collaborationType || '—'} | Effective: ${formatDateForDisplay(data.startDate)} to ${formatDateForDisplay(data.endDate)}
            </div>
          </div>
          
          <div class="section">
            <h3 class="section-title"><span class="section-number">1</span> PARTIES</h3>
            <div class="paragraph">
              <strong>1.1 University:</strong> ${data.university || '—'}. ${data.department || data.dept ? `Department: ${data.department || data.dept}.` : ''}
            </div>
            <div class="paragraph">
              <strong>1.2 Industry:</strong> ${data.companyName || '—'}. ${data.industryPartner ? `Specific Partner: ${data.industryPartner}.` : ''}
            </div>
            <div class="paragraph">
              <strong>1.3 Address:</strong> ${data.address || '—'}
            </div>
          </div>
          
          <div class="section">
            <h3 class="section-title"><span class="section-number">2</span> PURPOSE</h3>
            <div class="paragraph">
              ${data.description ? `The purpose of this MOU is to establish collaborative activities between the parties in relation to ${data.description}.` : `The purpose of this MOU is to establish collaborative activities between the parties, including but not limited to research, internships, training, and consultancy services as mutually agreed.`}
            </div>
          </div>
          
          <div class="section">
            <h3 class="section-title"><span class="section-number">3</span> SCOPE & RESPONSIBILITIES</h3>
            <div class="paragraph">
              <strong>3.1 University Responsibilities:</strong>
            </div>
            <ul class="bullet-list">
              <li>Provide academic supervision and subject matter expertise</li>
              <li>Facilitate student involvement in collaborative projects</li>
              <li>Offer access to academic resources and facilities as appropriate</li>
              <li>Support joint research initiatives and publications</li>
            </ul>
            
            <div class="paragraph">
              <strong>3.2 Industry Responsibilities:</strong>
            </div>
            <ul class="bullet-list">
              <li>Provide practical guidance and industrial mentorship</li>
              <li>Offer access to facilities, data, and real-world scenarios</li>
              <li>Support internship and training programs</li>
              <li>Collaborate on technology transfer and innovation</li>
            </ul>
            
            <div class="paragraph">
              <strong>3.3 Joint Responsibilities:</strong>
            </div>
            <ul class="bullet-list">
              <li>Specific responsibilities shall be agreed upon in writing and appended to this MOU where necessary</li>
              <li>Regular review meetings to assess progress and outcomes</li>
              <li>Mutual commitment to achieving the objectives outlined in Section 4</li>
            </ul>
          </div>
          
          ${objectivesList.length > 0 ? `
          <div class="section">
            <h3 class="section-title"><span class="section-number">4</span> OBJECTIVES</h3>
            <ul class="bullet-list">
              ${objectivesList.map(obj => `<li>${obj}</li>`).join('')}
            </ul>
          </div>
          ` : ''}
          
        </div>
        
        <!-- Content Page 2 -->
        <div class="content-page page-break">
          
          ${termsList.length > 0 ? `
          <div class="section">
            <h3 class="section-title"><span class="section-number">5</span> TERMS & CONDITIONS</h3>
            <ul class="bullet-list">
              ${termsList.map(term => `<li>${term}</li>`).join('')}
            </ul>
          </div>
          ` : '<div class="section"><h3 class="section-title"><span class="section-number">5</span> TERMS & CONDITIONS</h3><div class="paragraph">Specific terms and conditions to be mutually agreed upon by both parties.</div></div>'}
          
          <div class="section">
            <h3 class="section-title"><span class="section-number">6</span> DURATION</h3>
            <div class="paragraph">
              This MOU shall commence on <strong>${formatDateForDisplay(data.startDate)}</strong> and remain in effect until <strong>${formatDateForDisplay(data.endDate)}</strong>, unless earlier terminated in accordance with Section 8. The total duration is ${data.duration || 'as specified'}.
            </div>
          </div>
          
          <div class="section">
            <h3 class="section-title"><span class="section-number">7</span> CONFIDENTIALITY</h3>
            <div class="paragraph">
              Each party agrees to maintain confidentiality of shared proprietary information and to use such information only for the purposes set forth in this MOU, except as required by law or by prior written consent of the disclosing party. This obligation shall survive termination of this MOU.
            </div>
          </div>
          
          <div class="section">
            <h3 class="section-title"><span class="section-number">8</span> TERMINATION</h3>
            <div class="paragraph">
              Either party may terminate this MOU by providing thirty (30) days' prior written notice to the other party. Termination shall not affect accrued rights or obligations of either party at the date of termination. Upon termination, both parties shall return or destroy confidential information as agreed.
            </div>
          </div>
          
          <div class="signature-section">
            <h3 class="section-title"><span class="section-number">9</span> SIGNATURES</h3>
            <p class="paragraph">IN WITNESS WHEREOF, the parties hereto have executed this Memorandum of Understanding as of the dates set forth below.</p>
            
            <div class="signature-grid">
              <div class="signature-box">
                <div class="partner-name" style="margin-bottom: 20px;">For ${data.companyName || 'the Industry'}:</div>
                <div class="signature-line"></div>
                <div class="signature-details">
                  <p><strong>Name:</strong> ___________________________</p>
                  <p><strong>Title:</strong> ___________________________</p>
                  <p><strong>Signature:</strong> _______________________</p>
                  <p><strong>Date:</strong> ___________________________</p>
                </div>
              </div>
              
              <div class="signature-box">
                <div class="partner-name" style="margin-bottom: 20px;">For ${data.university || 'the University'}:</div>
                <div class="signature-line"></div>
                <div class="signature-details">
                  <p><strong>Name:</strong> ___________________________</p>
                  <p><strong>Title:</strong> ___________________________</p>
                  <p><strong>Signature:</strong> _______________________</p>
                  <p><strong>Date:</strong> ___________________________</p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="section">
            <h3 class="section-title"><span class="section-number">10</span> CONTACT INFORMATION</h3>
            <div class="info-grid">
              <div class="info-item">
                <div class="info-label">University Contact</div>
                <div class="info-value">${data.contactPerson || '—'}<br>${data.contactEmail || '—'}<br>${data.contactPhone || '—'}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Industry Contact</div>
                <div class="info-value">[To be specified by Industry]<br>[To be specified by Industry]<br>[To be specified by Industry]</div>
              </div>
            </div>
          </div>
          
          <div class="footer">
            <p><strong>Document Information:</strong></p>
            <p>Status: ${data.status || 'Draft'} | Category: ${data.category || 'draft'} | Generated: ${formatDateForDisplay(new Date())}</p>
            <p class="footer-note">
              This document contains confidential information and is intended only for the parties involved. 
              Any distribution, reproduction, or disclosure without written consent is prohibited.
            </p>
            <p class="footer-note">
              This is a system-generated document. For official signed copies, please contact the respective parties.
            </p>
          </div>
        </div>
      </body>
      </html>
    `;
  };

  // Create PDF using expo-print
  const createPDF = async (data) => {
    try {
      setGeneratingPDF(true);
      
      const html = generateHTMLForPDF(data);
      
      // Generate PDF using expo-print[citation:2]
      const { uri } = await Print.printToFileAsync({
        html: html,
        base64: false,
      });
      
      // Use the uri directly - Print.printToFileAsync already creates the file[citation:6]
      setGeneratingPDF(false);
      return { filePath: uri };
      
    } catch (error) {
      console.error('Error creating PDF:', error);
      setGeneratingPDF(false);
      throw error;
    }
  };

  // Share PDF function
  const sharePDF = async (filePath) => {
    try {
      // Check if sharing is available[citation:3]
      const isAvailable = await Sharing.isAvailableAsync();
      if (!isAvailable) {
        Alert.alert('Sharing not available', 'Sharing is not available on this device');
        return;
      }
      
      await Sharing.shareAsync(filePath, {
        UTI: '.pdf',
        mimeType: 'application/pdf',
        dialogTitle: 'Share MoU PDF',
      });
    } catch (error) {
      console.error('Error sharing PDF:', error);
      Alert.alert('Error', 'Failed to share PDF');
    }
  };

  // Download PDF function
  const downloadPDF = async (filePath) => {
    try {
      const isAvailable = await Sharing.isAvailableAsync();
      if (!isAvailable) {
        Alert.alert('Sharing not available', 'Sharing is not available on this device');
        return;
      }
      
      await Sharing.shareAsync(filePath, {
        UTI: '.pdf',
        mimeType: 'application/pdf',
        dialogTitle: 'Save MoU PDF',
      });
    } catch (error) {
      console.error('Error downloading PDF:', error);
      Alert.alert('Error', 'Failed to download PDF');
    }
  };

  // Preview PDF function
  const previewPDF = async (data) => {
    try {
      const file = await createPDF(data);
      await Print.printAsync({ uri: file.filePath });
    } catch (error) {
      console.error('Error in previewPDF:', error);
      Alert.alert('Error', 'Failed to generate PDF preview');
    }
  };

  // Handle PDF actions
  const handlePDFAction = async (action: 'preview' | 'share' | 'download', data) => {
    try {
      const file = await createPDF(data);
      
      switch (action) {
        case 'preview':
          await Print.printAsync({ uri: file.filePath });
          break;
        case 'share':
          await sharePDF(file.filePath);
          break;
        case 'download':
          await downloadPDF(file.filePath);
          break;
      }
      
      setShowPDFModal(false);
    } catch (error) {
      console.error('Error handling PDF action:', error);
      Alert.alert('Error', `Failed to ${action} PDF`);
    }
  };

  const handleCreate = async () => {
    // Validate all required fields
    const requiredFields = [
      'title', 'dept', 'type', 'companyName', 
      'startDate', 'endDate', 'address',
      'contactPerson', 'contactEmail', 'contactPhone'
    ];
    
    const missingFields = [];
    
    requiredFields.forEach(field => {
      const value = formData[field];
      
      if (field === 'startDate' || field === 'endDate') {
        if (!value) {
          const fieldName = field === 'startDate' ? 'start date' : 'end date';
          missingFields.push(fieldName);
        }
      } else {
        if (!value || (typeof value === 'string' && value.trim() === '')) {
          const fieldName = field === 'dept' ? 'department' : 
                           field === 'companyName' ? 'company name' : 
                           field.replace(/([A-Z])/g, ' $1').toLowerCase();
          missingFields.push(fieldName);
        }
      }
    });
    
    if (missingFields.length > 0) {
      Alert.alert(
        "Missing Required Fields", 
        `Please fill in: ${missingFields.join(', ')}`
      );
      return;
    }

    // Validate dates - ensure end date is after start date
    if (formData.endDate <= formData.startDate) {
      Alert.alert("Invalid Dates", "End date must be after start date");
      return;
    }

    // Validate email format if provided
    if (formData.contactEmail && !/^\S+@\S+\.\S+$/.test(formData.contactEmail)) {
      Alert.alert("Invalid Email", "Please enter a valid email address");
      return;
    }

    setLoading(true);
    console.log("🔄 Starting MoU creation process...");

    try {
      // Process objectives and terms safely
      const processTextToArray = (text: any): string[] => {
        if (!text && text !== "") return [];
        if (Array.isArray(text)) {
          return text
            .filter(item => item && typeof item === 'string')
            .map(item => item.trim())
            .filter(item => item !== '');
        }
        
        const str = String(text).trim();
        if (!str) return [];
        
        return str
          .split('\n')
          .filter(line => {
            const lineTrimmed = line.trim();
            return lineTrimmed !== '' && lineTrimmed !== '•';
          })
          .map(line => line.replace(/^[•\-]\s*/, '').trim())
          .filter(line => line !== '');
      };

      const backendData = {
        // Basic information
        title: formData.title.trim(),
        university: formData.university.trim(),
        companyName: formData.companyName.trim(),
        department: formData.dept.trim(),
        type: formData.type,
        collaborationType: formData.type,
        duration: formData.duration,
        startDate: formatDateForBackend(formData.startDate),
        endDate: formatDateForBackend(formData.endDate),
        address: formData.address.trim(),
        
        // Contact information
        contactPerson: formData.contactPerson.trim(),
        contactEmail: formData.contactEmail.trim(),
        contactPhone: formData.contactPhone.trim(),
        
        // Optional fields
        description: formData.description?.trim() || "",
        industryPartner: formData.industryPartner?.trim() || "",
        
        // Arrays (processed)
        objectives: processTextToArray(formData.objectives),
        terms: processTextToArray(formData.terms),
        
        // System fields
        status: "Draft",
        category: "draft",
        
        // For compatibility
        industry: formData.companyName.trim()
      };

      console.log("📤 Sending data to backend:", backendData);
      
      const result = await addMoU(backendData);
      
      setLoading(false);

      if (result.success) {
        console.log("✅ MoU created successfully!");
        console.log("✅ Created MoU data:", result.data);
        
        // Save the created data for PDF generation
        setCreatedMoUData(backendData);
        
        Alert.alert(
          "Success! 🎉",
          "MoU has been created successfully and saved as draft. Would you like to generate a formal PDF?",
          [
            { 
              text: "Later", 
              onPress: () => {
                navigation.navigate("Dashboard");
              },
              style: "cancel"
            },
            { 
              text: "Generate PDF", 
              onPress: () => {
                setShowPDFModal(true);
              }
            }
          ]
        );
      } else {
        console.error("❌ Error from addMoU:", result.error);
        
        Alert.alert(
          "Error Creating MoU",
          result.error || "Failed to create MoU. Please try again.",
          [
            { text: "OK" },
            { 
              text: "Try Again", 
              onPress: () => handleCreate(),
              style: "cancel" 
            }
          ]
        );
      }
    } catch (error) {
      setLoading(false);
      
      console.error("❌ Unexpected error in handleCreate:", error);
      console.error("❌ Error details:", {
        message: error.message,
        stack: error.stack
      });
      
      Alert.alert(
        "Unexpected Error",
        `An unexpected error occurred: ${error.message || 'Please try again'}`,
        [{ text: "OK" }]
      );
    }
  };

  const onStartDateChange = (event, selectedDate) => {
    setShowStartDatePicker(false);
    if (selectedDate) {
      setFormData({...formData, startDate: selectedDate});
    }
  };

  const onEndDateChange = (event, selectedDate) => {
    setShowEndDatePicker(false);
    if (selectedDate) {
      setFormData({...formData, endDate: selectedDate});
    }
  };

  const getDateDisplayText = (dateType: 'start' | 'end') => {
    const date = dateType === 'start' ? formData.startDate : formData.endDate;
    const formatted = formatDate(date);
    
    if (formatted === "Select Date") {
      return formatted;
    }
    
    const prefix = dateType === 'start' ? " Starts: " : " Ends: ";
    return prefix + formatted;
  };

  // PDF Modal Component
  const PDFModal = () => (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showPDFModal}
      onRequestClose={() => setShowPDFModal(false)}
    >
      <View style={styles.pdfModalOverlay}>
        <View style={styles.pdfModal}>
          <Text style={styles.pdfModalTitle}>MoU PDF Options</Text>
          <Text style={styles.pdfModalSubtitle}>Formal document with cover page and signatures</Text>
          
          <TouchableOpacity 
            style={styles.pdfOptionButton}
            onPress={() => handlePDFAction('preview', createdMoUData)}
            disabled={generatingPDF}
          >
            <Ionicons name="eye-outline" size={24} color={COLORS.primary} />
            <View style={styles.pdfOptionTextContainer}>
              <Text style={styles.pdfOptionText}>Preview PDF</Text>
              <Text style={styles.pdfOptionDescription}>View the formal MOU document</Text>
            </View>
            {generatingPDF && <ActivityIndicator size="small" color={COLORS.primary} style={{ marginLeft: 'auto' }} />}
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.pdfOptionButton}
            onPress={() => handlePDFAction('share', createdMoUData)}
            disabled={generatingPDF}
          >
            <Ionicons name="share-outline" size={24} color={COLORS.primary} />
            <View style={styles.pdfOptionTextContainer}>
              <Text style={styles.pdfOptionText}>Share PDF</Text>
              <Text style={styles.pdfOptionDescription}>Send to other apps</Text>
            </View>
            {generatingPDF && <ActivityIndicator size="small" color={COLORS.primary} style={{ marginLeft: 'auto' }} />}
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.pdfOptionButton}
            onPress={() => handlePDFAction('download', createdMoUData)}
            disabled={generatingPDF}
          >
            <Ionicons name="download-outline" size={24} color={COLORS.primary} />
            <View style={styles.pdfOptionTextContainer}>
              <Text style={styles.pdfOptionText}>Download PDF</Text>
              <Text style={styles.pdfOptionDescription}>Save to device</Text>
            </View>
            {generatingPDF && <ActivityIndicator size="small" color={COLORS.primary} style={{ marginLeft: 'auto' }} />}
          </TouchableOpacity>
          
          <View style={styles.pdfModalInfo}>
            <Ionicons name="information-circle-outline" size={16} color="#666" />
            <Text style={styles.pdfModalInfoText}>The PDF includes cover page, formal sections, and signature blocks</Text>
          </View>
          
          <TouchableOpacity 
            style={[styles.secondaryButton, { marginTop: 20 }]}
            onPress={() => setShowPDFModal(false)}
            disabled={generatingPDF}
          >
            <Text style={styles.secondaryButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <ScrollView style={styles.screenContainer}>
      <Header title="Create New MoU" back={true} />
      
      <View style={styles.formContainer}>
        {/* Partner Logos */}
        <View style={styles.partnerLogos}>
          <View style={styles.logoContainer}>
            <Image source={{ uri: userProfile.logo }} style={styles.partnerLogo} />
            <Text style={styles.partnerLabel}>Your Company</Text>
          </View>
          <Ionicons name="swap-horizontal" size={24} color={COLORS.primary} />
          <View style={styles.logoContainer}>
            <Image source={{ uri: universityLogos[formData.university] }} style={styles.partnerLogo} />
            <Text style={styles.partnerLabel}>University Partner</Text>
          </View>
        </View>

        <Text style={styles.formLabel}>University *</Text>
        <View style={styles.universityPicker}>
          {["Riphah International University", "NUST University", "LUMS University", "Other"].map(uni => (
            <TouchableOpacity
              key={uni}
              style={[
                styles.universityOption,
                formData.university === uni && styles.universityOptionActive
              ]}
              onPress={() => setFormData({...formData, university: uni})}
            >
              <Text style={[
                styles.universityOptionText,
                formData.university === uni && styles.universityOptionTextActive
              ]}>{uni}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.formLabel}>Company Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your company name"
          value={formData.companyName}
          onChangeText={text => setFormData({...formData, companyName: text})}
          placeholderTextColor="#999"
        />

        <Text style={styles.formLabel}>Department *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Software Engineering Department"
          value={formData.dept}
          onChangeText={text => setFormData({...formData, dept: text})}
          placeholderTextColor="#999"
        />

        <Text style={styles.formLabel}>Industry Partner (Optional)</Text>
        <TextInput
          style={styles.input}
          placeholder="Specific industry partner if different from company"
          value={formData.industryPartner}
          onChangeText={text => setFormData({...formData, industryPartner: text})}
          placeholderTextColor="#999"
        />

        <Text style={styles.formLabel}>Agreement Type *</Text>
        <View style={styles.typeGrid}>
          {["Research Collaboration", "Training & Placement", "Technology Transfer", "Student Internships", "Faculty Exchange"].map(type => (
            <TouchableOpacity
              key={type}
              style={[
                styles.typeOption,
                formData.type === type && styles.typeOptionActive
              ]}
              onPress={() => setFormData({...formData, type})}
            >
              <Text style={[
                styles.typeOptionText,
                formData.type === type && styles.typeOptionTextActive
              ]}>{type}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.formLabel}>Dates *</Text>
        <View style={styles.dateContainer}>
          <TouchableOpacity
            style={[
              styles.dateButton,
              formData.startDate && styles.dateButtonSelected
            ]}
            onPress={() => openDatePicker('start')}
          >
            <View style={styles.dateButtonContent}>
              <Ionicons 
                name="calendar-outline" 
                size={20} 
                color={formData.startDate ? COLORS.primary : "#999"} 
              />
              <View style={styles.dateButtonTextContainer}>
                <Text style={styles.dateButtonLabel}>Start Date</Text>
                <Text style={[
                  styles.dateButtonValue,
                  !formData.startDate && styles.dateButtonPlaceholder
                ]}>
                  {getDateDisplayText('start')}
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#999" />
          </TouchableOpacity>

          <View style={styles.dateSeparator}>
            <Ionicons name="arrow-forward" size={16} color="#193648" />
          </View>

          <TouchableOpacity
            style={[
              styles.dateButton,
              formData.endDate && styles.dateButtonSelected
            ]}
            onPress={() => openDatePicker('end')}
          >
            <View style={styles.dateButtonContent}>
              <Ionicons 
                name="calendar-outline" 
                size={20} 
                color={formData.endDate ? COLORS.primary : "#999"} 
              />
              <View style={styles.dateButtonTextContainer}>
                <Text style={styles.dateButtonLabel}>End Date</Text>
                <Text style={[
                  styles.dateButtonValue,
                  !formData.endDate && styles.dateButtonPlaceholder
                ]}>
                  {getDateDisplayText('end')}
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#999" />
          </TouchableOpacity>
        </View>

        {showStartDatePicker && Platform.OS === 'android' && (
          <DateTimePicker
            value={formData.startDate}
            mode="date"
            display="default"
            onChange={onStartDateChange}
            minimumDate={new Date()}
          />
        )}

        {showEndDatePicker && Platform.OS === 'android' && (
          <DateTimePicker
            value={formData.endDate}
            mode="date"
            display="default"
            onChange={onEndDateChange}
            minimumDate={formData.startDate}
          />
        )}

        {showDatePickerModal && Platform.OS === 'ios' && (
          <Modal
            animationType="slide"
            transparent={true}
            visible={showDatePickerModal}
            onRequestClose={() => setShowDatePickerModal(false)}
          >
            <View style={styles.datePickerModalOverlay}>
              <View style={styles.datePickerModal}>
                <View style={styles.datePickerHeader}>
                  <Text style={styles.datePickerTitle}>
                    Select {currentDateType === 'start' ? 'Start' : 'End'} Date
                  </Text>
                  <TouchableOpacity onPress={() => setShowDatePickerModal(false)}>
                    <Ionicons name="close" size={24} color="#193648" />
                  </TouchableOpacity>
                </View>
                
                <DateTimePicker
                  value={tempDate}
                  mode="date"
                  display="spinner"
                  onChange={(event, date) => date && setTempDate(date)}
                  minimumDate={currentDateType === 'start' ? new Date() : formData.startDate}
                  style={styles.datePickerIOS}
                />
                
                <View style={styles.datePickerActions}>
                  <TouchableOpacity 
                    style={styles.datePickerCancelButton}
                    onPress={() => setShowDatePickerModal(false)}
                  >
                    <Text style={styles.datePickerCancelText}>Cancel</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={styles.datePickerConfirmButton}
                    onPress={handleDateConfirm}
                  >
                    <Text style={styles.datePickerConfirmText}>Confirm</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        )}

        <Text style={styles.formLabel}>Duration *</Text>
        <View style={styles.durationGrid}>
          {["6 Months", "1 Year", "2 Years", "3 Years", "5 Years"].map(duration => (
            <TouchableOpacity
              key={duration}
              style={[
                styles.durationOption,
                formData.duration === duration && styles.durationOptionActive
              ]}
              onPress={() => setFormData({...formData, duration})}
            >
              <Text style={[
                styles.durationOptionText,
                formData.duration === duration && styles.durationOptionTextActive
              ]}>{duration}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.formLabel}>Company Address *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Enter full company address"
          value={formData.address}
          onChangeText={text => setFormData({...formData, address: text})}
          multiline
          numberOfLines={2}
          placeholderTextColor="#999"
        />

        <Text style={styles.formLabel}>Agreement Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Industry-Academia Research Collaboration Agreement"
          value={formData.title}
          onChangeText={text => setFormData({...formData, title: text})}
          placeholderTextColor="#999"
        />

        <Text style={styles.formLabel}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Brief description of the collaboration..."
          value={formData.description}
          onChangeText={text => setFormData({...formData, description: text})}
          multiline
          numberOfLines={3}
          placeholderTextColor="#999"
        />

        <Text style={styles.formLabel}>Objectives (One per line)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="• Joint research publications\n• Student internship programs\n• Faculty exchange programs"
          value={formData.objectives}
          onChangeText={text => setFormData({...formData, objectives: text})}
          multiline
          numberOfLines={4}
          placeholderTextColor="#999"
        />

        <Text style={styles.formLabel}>Terms & Conditions (One per line)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="• Duration: 2 years renewable\n• Intellectual property shared 60-40\n• Minimum 10 internships per year"
          value={formData.terms}
          onChangeText={text => setFormData({...formData, terms: text})}
          multiline
          numberOfLines={4}
          placeholderTextColor="#999"
        />

        <Text style={styles.sectionTitle}>Contact Information</Text>
        
        <Text style={styles.formLabel}>Contact Person *</Text>
        <TextInput
          style={styles.input}
          placeholder="University liaison officer name"
          value={formData.contactPerson}
          onChangeText={text => setFormData({...formData, contactPerson: text})}
          placeholderTextColor="#999"
        />

        <Text style={styles.formLabel}>Contact Email *</Text>
        <TextInput
          style={styles.input}
          placeholder="liaison@university.edu.pk"
          value={formData.contactEmail}
          onChangeText={text => setFormData({...formData, contactEmail: text})}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor="#999"
        />

        <Text style={styles.formLabel}>Contact Phone *</Text>
        <TextInput
          style={styles.input}
          placeholder="+92 300 0000000"
          value={formData.contactPhone}
          onChangeText={text => setFormData({...formData, contactPhone: text})}
          keyboardType="phone-pad"
          placeholderTextColor="#999"
        />

        {/* Preview PDF Button */}
        <TouchableOpacity 
          style={[styles.secondaryButton, generatingPDF && styles.disabledButton]} 
          onPress={() => {
            if (createdMoUData) {
              setShowPDFModal(true);
            } else {
              Alert.alert(
                "Preview PDF",
                "Please create the MoU first to generate a formal PDF document.",
                [{ text: "OK" }]
              );
            }
          }}
          disabled={generatingPDF}
        >
          {generatingPDF ? (
            <ActivityIndicator color={COLORS.primary} />
          ) : (
            <>
              <Ionicons name="document-text" size={20} color={COLORS.primary} />
              <Text style={styles.secondaryButtonText}>Generate Formal PDF</Text>
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.primaryButton, loading && styles.disabledButton]} 
          onPress={handleCreate}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={styles.primaryButtonText}>Create MoU Draft</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.formHint}>
          * Required fields. The MoU will be created as a draft and can be activated after review.
        </Text>
      </View>

      {/* PDF Modal */}
      <PDFModal />
    </ScrollView>
  );
};