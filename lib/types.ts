// Shared option types used by all seed files
export interface FieldOption {
  readonly label: string;
  readonly value: string;
}

export interface HierarchicalFieldOption extends FieldOption {
  readonly parent: string;
}

// ─── Designer discipline taxonomy ────────────────────────────────────────────

export enum Industry {
  Branding = 'branding',
  Graphic = 'graphic',
  Editorial = 'editorial',
  UI = 'ui',
  Motion = 'motion',
  Animation = 'animation',
  Illustration = 'illustration',
  Conceptual = 'conceptual',
}

export enum ConceptualSubType {
  Environmental = 'environmental',
  Character = 'character',
  Props = 'props',
  Vehicle = 'vehicle',
  Creature = 'creature',
  Architectural = 'architectural',
}

// ─── Services per industry ───────────────────────────────────────────────────

export enum BrandingService {
  Logo = 'logo',
  Identity = 'identity',
  Guidelines = 'guidelines',
  BrandStrategy = 'brand-strategy',
  Naming = 'naming',
}

export enum GraphicService {
  Poster = 'poster',
  Packaging = 'packaging',
  Print = 'print',
  Campaign = 'campaign',
  Infographic = 'infographic',
  Merch = 'merch',
}

export enum EditorialService {
  MagazineLayout = 'magazine-layout',
  BookCover = 'book-cover',
  Newspaper = 'newspaper',
  Zine = 'zine',
  AnnualReport = 'annual-report',
}

export enum UIService {
  Web = 'web',
  App = 'app',
  Dashboard = 'dashboard',
  LandingPage = 'landing-page',
  DesignSystem = 'design-system',
}

export enum MotionService {
  TitleSequence = 'title-sequence',
  Explainer = 'explainer',
  SocialContent = 'social-content',
  Broadcast = 'broadcast',
  LoopAnimation = 'loop-animation',
}

export enum AnimationService {
  Character2D = '2d-character',
  Character3D = '3d-character',
  MotionGraphics = 'motion-graphics',
  StopMotion = 'stop-motion',
  Explainer = 'explainer-animation',
}

export enum IllustrationService {
  Editorial = 'editorial-illustration',
  CharacterDesign = 'character-design',
  SurfacePattern = 'surface-pattern',
  SpotIllustration = 'spot-illustration',
  ChildrensBook = 'childrens-book',
}

export enum ConceptualService {
  EnvironmentDesign = 'environment-design',
  CharacterDesign = 'conceptual-character-design',
  PropDesign = 'prop-design',
  VehicleDesign = 'vehicle-design',
  CreatureDesign = 'creature-design',
  ArchitecturalConcept = 'architectural-concept',
}

export type Service =
  | BrandingService
  | GraphicService
  | EditorialService
  | UIService
  | MotionService
  | AnimationService
  | IllustrationService
  | ConceptualService;

// ─── Deliverables per service ────────────────────────────────────────────────

export enum LogoDeliverable {
  Wordmark = 'wordmark',
  Lettermark = 'lettermark',
  Brandmark = 'brandmark',
  CombinationMark = 'combination-mark',
  Emblem = 'emblem',
}

export enum IdentityDeliverable {
  BusinessCard = 'business-card',
  Letterhead = 'letterhead',
  BrandGuidelines = 'brand-guidelines',
  Stationery = 'stationery',
  PackagingSystem = 'packaging-system',
}

export enum GuidelinesDeliverable {
  ColourSystem = 'colour-system',
  TypographySystem = 'typography-system',
  IconSystem = 'icon-system',
  GridSystem = 'grid-system',
  VoiceAndTone = 'voice-and-tone',
}

export enum BrandStrategyDeliverable {
  PositioningStatement = 'positioning-statement',
  BrandArchitecture = 'brand-architecture',
  MessagingFramework = 'messaging-framework',
  CompetitorAnalysis = 'competitor-analysis',
}

export enum NamingDeliverable {
  BrandName = 'brand-name',
  ProductName = 'product-name',
  Tagline = 'tagline',
  DomainName = 'domain-name',
}

export enum PosterDeliverable {
  EventPoster = 'event-poster',
  ProductPoster = 'product-poster',
  CulturalPoster = 'cultural-poster',
  SeriesPoster = 'series-poster',
  GigPoster = 'gig-poster',
}

export enum PackagingDeliverable {
  Box = 'box',
  Bag = 'bag',
  Label = 'label',
  Sleeve = 'sleeve',
  Tin = 'tin',
}

export enum PrintDeliverable {
  Brochure = 'brochure',
  Flyer = 'flyer',
  Banner = 'banner',
  Catalogue = 'catalogue',
}

export enum CampaignDeliverable {
  KeyVisual = 'key-visual',
  AdSet = 'ad-set',
  Billboard = 'billboard',
  SocialSuite = 'social-suite',
}

export enum MagazineLayoutDeliverable {
  CoverSpread = 'cover-spread',
  EditorialSpread = 'editorial-spread',
  TableOfContents = 'table-of-contents',
  FeatureArticle = 'feature-article',
}

export enum BookCoverDeliverable {
  FrontCover = 'front-cover',
  FullWrap = 'full-wrap',
  SeriesCover = 'series-cover',
  EbookCover = 'ebook-cover',
}

export enum WebDeliverable {
  Homepage = 'homepage',
  LandingPage = 'landing-page',
  AboutPage = 'about-page',
  ContactPage = 'contact-page',
  ProductPage = 'product-page',
}

export enum AppDeliverable {
  NavigationBar = 'navigation-bar',
  Onboarding = 'onboarding',
  Dashboard = 'app-dashboard',
  SettingsScreen = 'settings-screen',
  CardComponent = 'card-component',
  ProfileScreen = 'profile-screen',
}

export enum DashboardDeliverable {
  AnalyticsDashboard = 'analytics-dashboard',
  AdminPanel = 'admin-panel',
  DataViz = 'data-visualisation',
  KPIWidget = 'kpi-widget',
}

export enum TitleSequenceDeliverable {
  OpeningSequence = 'opening-sequence',
  ClosingCredits = 'closing-credits',
  Bumper = 'bumper',
}

export enum SocialContentDeliverable {
  InstagramPost = 'instagram-post',
  InstagramStory = 'instagram-story',
  YouTubeBumper = 'youtube-bumper',
  TikTokLoop = 'tiktok-loop',
}

export enum CharacterDesignDeliverable {
  TurnaroundSheet = 'turnaround-sheet',
  ExpressionSheet = 'expression-sheet',
  ActionPose = 'action-pose',
  CostumeVariants = 'costume-variants',
  ReferenceSheet = 'reference-sheet',
}

export enum EnvironmentDesignDeliverable {
  ExteriorView = 'exterior-view',
  InteriorView = 'interior-view',
  OverheadMap = 'overhead-map',
  AtmosphericRender = 'atmospheric-render',
  KeyArt = 'key-art',
}

export enum PropDesignDeliverable {
  PropConcept = 'prop-concept',
  PropSheet = 'prop-sheet',
  PropVariants = 'prop-variants',
  MaterialStudy = 'material-study',
}

export enum VehicleDesignDeliverable {
  SideProfile = 'side-profile',
  ThreeQuarterView = 'three-quarter-view',
  InteriorView = 'vehicle-interior-view',
  ConceptSheet = 'concept-sheet',
}

export enum CreatureDesignDeliverable {
  FullBodyConcept = 'full-body-concept',
  TurnaroundSheet = 'creature-turnaround-sheet',
  DetailSheet = 'detail-sheet',
  ExpressionSheet = 'creature-expression-sheet',
}

export enum SurfacePatternDeliverable {
  TextilePattern = 'textile-pattern',
  WallpaperPattern = 'wallpaper-pattern',
  PackagingPattern = 'packaging-pattern',
  StationeryPattern = 'stationery-pattern',
}

export type Deliverable =
  | LogoDeliverable
  | IdentityDeliverable
  | GuidelinesDeliverable
  | BrandStrategyDeliverable
  | NamingDeliverable
  | PosterDeliverable
  | PackagingDeliverable
  | PrintDeliverable
  | CampaignDeliverable
  | MagazineLayoutDeliverable
  | BookCoverDeliverable
  | WebDeliverable
  | AppDeliverable
  | DashboardDeliverable
  | TitleSequenceDeliverable
  | SocialContentDeliverable
  | CharacterDesignDeliverable
  | EnvironmentDesignDeliverable
  | PropDesignDeliverable
  | VehicleDesignDeliverable
  | CreatureDesignDeliverable
  | SurfacePatternDeliverable;

// ─── Assembled prompt shape ──────────────────────────────────────────────────

export interface PromptFields {
  readonly industry: Industry;
  readonly conceptualSubType?: ConceptualSubType;
  readonly service: Service;
  readonly deliverable: Deliverable;
  readonly businessIndustry: string;
  readonly businessType: string;
  readonly businessName: string;
  readonly country: string;
  readonly city: string;
  readonly personalityEthos: readonly string[];
  readonly emotionMoodPathos: string;
  readonly targetAudience: string;
}

export interface GeneratedPrompt {
  readonly id: string;
  readonly fields: PromptFields;
  readonly output: string;
}
