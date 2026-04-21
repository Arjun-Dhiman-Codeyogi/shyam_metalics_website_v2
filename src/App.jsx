import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'

const Home = lazy(() => import('./pages/Home'))
const CareerAtShyam = lazy(() => import('./pages/CareerAtShyam'))
const LifeAtShyam = lazy(() => import('./pages/LifeAtShyam'))
const ESG = lazy(() => import('./pages/ESG'))
const CSR = lazy(() => import('./pages/CSR'))
const Blogs = lazy(() => import('./pages/Blogs'))
const Leadership = lazy(() => import('./pages/Leadership'))
const Manufacturing = lazy(() => import('./pages/Manufacturing'))
const NewsAndEvents = lazy(() => import('./pages/NewsAndEvents'))
const BusinessOverview = lazy(() => import('./pages/BusinessOverview'))

// Iron & Steel
const IronAndSteel = lazy(() => import('./pages/IronAndSteel'))
const CarbonSteel = lazy(() => import('./pages/CarbonSteel'))
const Pellet = lazy(() => import('./pages/Pellet'))
const SpongeIron = lazy(() => import('./pages/SpongeIron'))
const PigIron = lazy(() => import('./pages/PigIron'))
const Billet = lazy(() => import('./pages/Billet'))
const TmtBar = lazy(() => import('./pages/TmtBar'))
const StructuralSteel = lazy(() => import('./pages/StructuralSteel'))
const WireRods = lazy(() => import('./pages/WireRods'))
const CrashBarrier = lazy(() => import('./pages/CrashBarrier'))
const StainlessSteel = lazy(() => import('./pages/StainlessSteel'))
const SsBillets = lazy(() => import('./pages/SsBillets'))
const SsRebar = lazy(() => import('./pages/SsRebar'))
const SsHotRolledBar = lazy(() => import('./pages/SsHotRolledBar'))
const SsBrightBar = lazy(() => import('./pages/SsBrightBar'))
const SsWires = lazy(() => import('./pages/SsWires'))
const SsWeldingWires = lazy(() => import('./pages/SsWeldingWires'))
const SsWireRod = lazy(() => import('./pages/SsWireRod'))
const FerroAlloys = lazy(() => import('./pages/FerroAlloys'))
const FlatProducts = lazy(() => import('./pages/FlatProducts'))
const PipeHollowSections = lazy(() => import('./pages/PipeHollowSections'))

// Aluminium
const Aluminium = lazy(() => import('./pages/Aluminium'))
const KitchenFoil = lazy(() => import('./pages/KitchenFoil'))
const BatteryFoil = lazy(() => import('./pages/BatteryFoil'))
const BareAluminium = lazy(() => import('./pages/BareAluminium'))
const FinStock = lazy(() => import('./pages/FinStock'))

// Energy
const Energy = lazy(() => import('./pages/Energy'))
const RenewablePower = lazy(() => import('./pages/RenewablePower'))
const CaptivePower = lazy(() => import('./pages/CaptivePower'))
const RailwayWagons = lazy(() => import('./pages/RailwayWagons'))

// Others
const SelTiger = lazy(() => import('./pages/SelTiger'))
const EnvironmentCompliance = lazy(() => import('./pages/EnvironmentCompliance'))
const Testimonials = lazy(() => import('./pages/Testimonials'))
const ContactUs = lazy(() => import('./pages/ContactUs'))
const CompanyLocation = lazy(() => import('./pages/CompanyLocation'))
const AboutOverview = lazy(() => import('./pages/AboutOverview'))
const Accreditations = lazy(() => import('./pages/Accreditations'))

// Investors
const AnnualReturn = lazy(() => import('./pages/AnnualReturn'))
const FinancialAnnualReport = lazy(() => import('./pages/FinancialAnnualReport'))
const FinancialSubsidiaries = lazy(() => import('./pages/FinancialSubsidiaries'))
const FinancialResults = lazy(() => import('./pages/FinancialResults'))
const NewspaperPublication = lazy(() => import('./pages/NewspaperPublication'))
const PressRelease = lazy(() => import('./pages/PressRelease'))
const Notices = lazy(() => import('./pages/Notices'))
const Regulation30Disclosures = lazy(() => import('./pages/Regulation30Disclosures'))
const Policies = lazy(() => import('./pages/Policies'))
const Environment = lazy(() => import('./pages/Environment'))
const QipDocuments = lazy(() => import('./pages/QipDocuments'))
const InvestorAnalystMeet = lazy(() => import('./pages/InvestorAnalystMeet'))
const CreditRating = lazy(() => import('./pages/CreditRating'))
const PostalBallot = lazy(() => import('./pages/PostalBallot'))
const Agm = lazy(() => import('./pages/Agm'))
const SebiRegulation46 = lazy(() => import('./pages/SebiRegulation46'))
const FamiliarizationProgramme = lazy(() => import('./pages/FamiliarizationProgramme'))
const SebiDisputeResolution = lazy(() => import('./pages/SebiDisputeResolution'))
const TdsDeclarations = lazy(() => import('./pages/TdsDeclarations'))
const OtherCompliances = lazy(() => import('./pages/OtherCompliances'))
const KmpContactDetails = lazy(() => import('./pages/KmpContactDetails'))
const InvestorRelationsContact = lazy(() => import('./pages/InvestorRelationsContact'))
const ShareholdingPattern = lazy(() => import('./pages/ShareholdingPattern'))
const CorporateGovernanceReport = lazy(() => import('./pages/CorporateGovernanceReport'))
const ReconciliationShareCapitalAuditReport = lazy(() => import('./pages/ReconciliationShareCapitalAuditReport'))
const InvestorsGrievancesReport = lazy(() => import('./pages/InvestorsGrievancesReport'))
const IntegratedFinancials = lazy(() => import('./pages/IntegratedFinancials'))
const IntegratedGovernance = lazy(() => import('./pages/IntegratedGovernance'))
const Regulation745 = lazy(() => import('./pages/Regulation745'))
const Regulation409 = lazy(() => import('./pages/Regulation409'))
const Regulation73 = lazy(() => import('./pages/Regulation73'))

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/careers" element={<CareerAtShyam />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/sustainability" element={<ESG />} />
          <Route path="/community" element={<CSR />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/manufacturing" element={<Manufacturing />} />
          <Route path="/news" element={<NewsAndEvents />} />
          <Route path="/business-overview" element={<BusinessOverview />} />

          {/* Iron & Steel — Carbon Steel */}
          <Route path="/iron-and-steel" element={<IronAndSteel />} />
          <Route path="/carbon-steel" element={<CarbonSteel />} />
          <Route path="/carbon-steel/pellet" element={<Pellet />} />
          <Route path="/carbon-steel/sponge-iron" element={<SpongeIron />} />
          <Route path="/carbon-steel/pig-iron" element={<PigIron />} />
          <Route path="/carbon-steel/billet" element={<Billet />} />
          <Route path="/carbon-steel/tmt-bar" element={<TmtBar />} />
          <Route path="/carbon-steel/structural-steel" element={<StructuralSteel />} />
          <Route path="/carbon-steel/wire-rods" element={<WireRods />} />
          <Route path="/carbon-steel/crash-barrier" element={<CrashBarrier />} />

          {/* Iron & Steel — Stainless Steel */}
          <Route path="/stainless-steel" element={<StainlessSteel />} />
          <Route path="/stainless-steel/ss-billets" element={<SsBillets />} />
          <Route path="/stainless-steel/ss-rebar" element={<SsRebar />} />
          <Route path="/stainless-steel/ss-hot-rolled-bar" element={<SsHotRolledBar />} />
          <Route path="/stainless-steel/ss-bright-bar" element={<SsBrightBar />} />
          <Route path="/stainless-steel/ss-wires" element={<SsWires />} />
          <Route path="/stainless-steel/ss-welding-wires" element={<SsWeldingWires />} />
          <Route path="/stainless-steel/ss-wire-rod" element={<SsWireRod />} />

          {/* Iron & Steel — Others */}
          <Route path="/ferro-alloys" element={<FerroAlloys />} />
          <Route path="/flat-products" element={<FlatProducts />} />
          <Route path="/flat-products/pipe-hollow-sections" element={<PipeHollowSections />} />

          {/* Aluminium */}
          <Route path="/aluminium" element={<Aluminium />} />
          <Route path="/aluminium/kitchen-foil" element={<KitchenFoil />} />
          <Route path="/aluminium/battery-foil" element={<BatteryFoil />} />
          <Route path="/aluminium/bare-aluminium" element={<BareAluminium />} />
          <Route path="/aluminium/finstocks" element={<FinStock />} />

          {/* Energy */}
          <Route path="/energy" element={<Energy />} />
          <Route path="/energy/renewable-power" element={<RenewablePower />} />
          <Route path="/energy/captive-power" element={<CaptivePower />} />
          <Route path="/energy/railway-wagons" element={<RailwayWagons />} />

          {/* Investor Relations */}
          <Route path="/annual-return" element={<AnnualReturn />} />
          <Route path="/financial-annual-report" element={<FinancialAnnualReport />} />
          <Route path="/financial-subsidiaries" element={<FinancialSubsidiaries />} />
          <Route path="/financial-results" element={<FinancialResults />} />
          <Route path="/newspaper-publication" element={<NewspaperPublication />} />
          <Route path="/press-release" element={<PressRelease />} />
          <Route path="/notices" element={<Notices />} />
          <Route path="/regulation-30-disclosures" element={<Regulation30Disclosures />} />
          <Route path="/policies" element={<Policies />} />
          <Route path="/environment" element={<Environment />} />
          <Route path="/qip" element={<QipDocuments />} />
          <Route path="/investor-analyst-meet" element={<InvestorAnalystMeet />} />
          <Route path="/credit-rating" element={<CreditRating />} />
          <Route path="/postal-ballot" element={<PostalBallot />} />
          <Route path="/agm" element={<Agm />} />
          <Route path="/sebi-regulation-46" element={<SebiRegulation46 />} />
          <Route path="/familiarization-programme" element={<FamiliarizationProgramme />} />
          <Route path="/sebi-dispute-resolution" element={<SebiDisputeResolution />} />
          <Route path="/tds-declarations" element={<TdsDeclarations />} />
          <Route path="/other-compliances" element={<OtherCompliances />} />
          <Route path="/kmp-contact-details" element={<KmpContactDetails />} />
          <Route path="/investor-relations-contact" element={<InvestorRelationsContact />} />
          <Route path="/shareholding-pattern" element={<ShareholdingPattern />} />
          <Route path="/corporate-governance-report" element={<CorporateGovernanceReport />} />
          <Route path="/reconciliation-share-capital-audit-report" element={<ReconciliationShareCapitalAuditReport />} />
          <Route path="/investors-grievances-report" element={<InvestorsGrievancesReport />} />
          <Route path="/integrated-financials" element={<IntegratedFinancials />} />
          <Route path="/integrated-governance" element={<IntegratedGovernance />} />
          <Route path="/regulation-74-5" element={<Regulation745 />} />
          <Route path="/regulation-40-9" element={<Regulation409 />} />
          <Route path="/regulation-7-3" element={<Regulation73 />} />

          {/* About */}
          <Route path="/about-overview" element={<AboutOverview />} />
          <Route path="/accreditations" element={<Accreditations />} />
          <Route path="/testimonials" element={<Testimonials />} />

          {/* Others */}
          <Route path="/seltiger" element={<SelTiger />} />
          <Route path="/environment-compliance" element={<EnvironmentCompliance />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/company-location" element={<CompanyLocation />} />
          <Route path="/career-at-shyam" element={<CareerAtShyam />} />
          <Route path="/life-at-shyam" element={<LifeAtShyam />} />
          <Route path="/esg" element={<ESG />} />
          <Route path="/csr" element={<CSR />} />
          <Route path="/blogs" element={<Blogs />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}
