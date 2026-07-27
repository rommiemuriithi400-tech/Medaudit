import Hero from "../components/landing/Hero";
import Statistics from "../components/landing/Statistics";
import WhyMedAudit from "../components/landing/WhyMedAudit";
import Workflow from "../components/landing/Workflow";
import AuditTimeline from "../components/audit/AuditTimeline";
import DashboardPreview from "../components/landing/DashboardPreview";
import CoreFeatures from "../components/landing/CoreFeatures";
import SystemArchitecture from "../components/landing/SystemArchitecture";
import ComparisonSection from "../components/landing/ComparisonSection";
import Footer from "../components/common/Footer";

const Home = () => {
  return (
    <>
      <Hero />
      <Statistics />
      <WhyMedAudit />
      <Workflow />
      <AuditTimeline/>
      <DashboardPreview/>
      <CoreFeatures/>
      <SystemArchitecture/>
      <ComparisonSection/>
      <Footer/>
    </>
  );
};

export default Home;