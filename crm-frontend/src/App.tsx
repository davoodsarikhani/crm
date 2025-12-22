import React from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";

// صفحات ساده برای تست روتینگ – بعداً هر کدوم رو واقعی می‌کنیم
const DashboardPage: React.FC = () => (
  <>
    <div className="content-card">
      <h2>داشبورد CRM</h2>
      <p>اینجا بعداً KPIها، VoC، تیکت‌ها و وضعیت مرکز تماس را می‌آوریم.</p>
    </div>
    <div className="content-card">
      <p>
        فعلاً این فقط یک اسکلت اولیه است برای تست Layout، RTL و اسکرول‌بار
        مخفی.
      </p>
    </div>
  </>
);

const CustomersPage: React.FC = () => (
  <div className="content-card">
    <h2>مشتریان و حساب‌ها</h2>
    <p>لیست مشتریان، پروفایل‌ها، حساب‌ها و سگمنت‌ها اینجا خواهد بود.</p>
  </div>
);

const SubscriptionsPage: React.FC = () => (
  <div className="content-card">
    <h2>اشتراک‌ها و خدمات</h2>
    <p>مدیریت اشتراک‌ها و سرویس‌های فعال مشتریان.</p>
  </div>
);

const TicketsPage: React.FC = () => (
  <div className="content-card">
    <h2>تیکت‌ها و تعاملات</h2>
    <p>در گام‌های بعدی این صفحه می‌شود مرکز اصلی عملیات پشتیبانی.</p>
  </div>
);

const ContactCenterPage: React.FC = () => (
  <div className="content-card">
    <h2>مرکز تماس</h2>
    <p>داشبورد صف‌ها، اپراتورها و سشن‌های تماس اینجا پیاده‌سازی می‌شود.</p>
  </div>
);

const VoCPage: React.FC = () => (
  <div className="content-card">
    <h2>VoC و نظرسنجی</h2>
    <p>قالب‌های نظرسنجی، دعوت‌نامه‌ها و گزارش‌های CSAT/NPS/CES.</p>
  </div>
);

const KnowledgePage: React.FC = () => (
  <div className="content-card">
    <h2>مدیریت دانش</h2>
    <p>مشکلات شناخته‌شده (Issues) و راه‌حل‌ها (Solutions) اینجا می‌آید.</p>
  </div>
);

const AssetsPage: React.FC = () => (
  <div className="content-card">
    <h2>تجهیزات و دارایی‌ها</h2>
    <p>Equipment Types / Models / Instances و لینک به سرویس‌ها و تیکت‌ها.</p>
  </div>
);

const App: React.FC = () => {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/subscriptions" element={<SubscriptionsPage />} />
        <Route path="/tickets" element={<TicketsPage />} />
        <Route path="/contact-center" element={<ContactCenterPage />} />
        <Route path="/voc" element={<VoCPage />} />
        <Route path="/knowledge" element={<KnowledgePage />} />
        <Route path="/assets" element={<AssetsPage />} />
      </Routes>
    </MainLayout>
  );
};

export default App;
