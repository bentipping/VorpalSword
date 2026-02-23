import PhoneIcon from "@mui/icons-material/Phone";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import FacebookIcon from "@mui/icons-material/Facebook";
import PolicyIcon from "@mui/icons-material/Policy";
import CurrencyBitcoinIcon from "@mui/icons-material/CurrencyBitcoin";
import BusinessIcon from "@mui/icons-material/Business";
import ArticleIcon from "@mui/icons-material/Article";
import ViewListIcon from "@mui/icons-material/ViewList";
import DirectionsBoatIcon from "@mui/icons-material/DirectionsBoat";
import InfoIcon from '@mui/icons-material/Info';
import DnsIcon from '@mui/icons-material/Dns';
import SettingsEthernetIcon from '@mui/icons-material/SettingsEthernet';
import LanguageIcon from '@mui/icons-material/Language';
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import BadgeIcon from "@mui/icons-material/Badge";
import ForumIcon from "@mui/icons-material/Forum";
import StorageIcon from "@mui/icons-material/Storage";
import TwitterIcon from "@mui/icons-material/Twitter";
import HubIcon from "@mui/icons-material/Hub";
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
import DirectionsWalkIcon from "@mui/icons-material/DirectionsWalk";
import BuildIcon from "@mui/icons-material/Build";
import CrisisAlertIcon from '@mui/icons-material/CrisisAlert';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import HomeIcon from '@mui/icons-material/Home';
import OndemandVideoIcon from "@mui/icons-material/OndemandVideo";
import FingerprintIcon from "@mui/icons-material/Fingerprint";
import EventIcon from "@mui/icons-material/Event";
import CampaignIcon from "@mui/icons-material/Campaign";
import YouTubeIcon from "@mui/icons-material/YouTube";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import RedditIcon from "@mui/icons-material/Reddit";
import TelegramIcon from "@mui/icons-material/Telegram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import GitHubIcon from "@mui/icons-material/GitHub";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import LocationCityIcon from "@mui/icons-material/LocationCity";
import GavelIcon from "@mui/icons-material/Gavel";

import { T } from "../../../theme/designTokens";

export const nodeColors = {
  // People & Identity
  PERSON: "#4C7BD9",         // Institutional blue
  VICTIM: "#C74646",         // Institutional red
  ALIAS: "#8C6CF0",          // Institutional purple

  // Communication
  PHONE: "#3FA37C",          // Institutional green
  EMAIL: "#C78B3C",          // Institutional amber
  FACEBOOK: "#1877F2",       // Facebook blue
  TWITTER: "#1DA1F2",        // Twitter blue
  LINKEDIN: "#0077B5",       // LinkedIn blue
  INSTAGRAM: "#E1306C",      // Instagram pink/red
  REDDIT: "#FF4500",         // Reddit orange
  TELEGRAM: "#24A1DE",       // Telegram blue
  WHATSAPP: "#25D366",       // WhatsApp green
  YOUTUBE: "#FF0000",        // YouTube red
  TIKTOK: "#0F1720",
  GITHUB: "#0F1720",
  MEDIA: "#4C7BD9",

  // Organizations & Companies
  COMPANY: "#C74646",
  BANKACCOUNT: "#3FA37C",
  SERVER: "#4C7BD9",
  HOST: "#8C6CF0",
  FORUM: "#C78B3C",

  // Documents & Investigation
  DOCUMENT: "#4C7BD9",
  INVESTIGATION: "#C74646",
  TOOLKIT: "#6B7785",
  EVIDENCE: "#8C6CF0",
  INFORMATION: "#C78B3C",

  // Locations & Assets
  LOCATION: "#C78B3C",
  RESIDENTIAL: "#C78B3C",
  ADDRESS: "#C78B3C",
  VESSEL: "#4C7BD9",
  CAR: "#6B7785",

  // Financial & Crypto
  CRYPTOCURRENCY: "#3FA37C",
  WALLETCLUSTER: "#3FA37C",
  EXCHANGE: "#C78B3C",
  MULE: "#3FA37C",

  // Events & Alerts
  EVENT: "#3FA37C",
  OFFENCE: "#C74646",
  PROPAGANDA: "#C78B3C",
};

export function NodeIcon({ type, size = 12, background = true }) {
  const iconStyle = {
    width: size * 3 + "px",
    height: size * 3 + "px",
    verticalAlign: background ? "middle" : "unset"
  };

  const nodeIcons = {
    PERSON: <PersonIcon style={iconStyle} />,
    PHONE: <PhoneIcon style={iconStyle} />,
    EMAIL: <EmailIcon style={iconStyle} />,
    FACEBOOK: <FacebookIcon style={iconStyle} />,
    INVESTIGATION: <PolicyIcon style={iconStyle} />,
    CRYPTOCURRENCY: <CurrencyBitcoinIcon style={iconStyle} />,
    COMPANY: <BusinessIcon style={iconStyle} />,
    DOCUMENT: <ArticleIcon style={iconStyle} />,
    LIST: <ViewListIcon style={iconStyle} />,
    VESSEL: <DirectionsBoatIcon style={iconStyle} />,
    INFORMATION: <InfoIcon style={iconStyle} />,
    HOST: <DnsIcon style={iconStyle} />,
    IP: <SettingsEthernetIcon style={iconStyle} />,
    DOMAIN: <LanguageIcon style={iconStyle} />,
    BANKACCOUNT: <AccountBalanceIcon style={iconStyle} />,
    ALIAS: <BadgeIcon style={iconStyle} />,
    FORUM: <ForumIcon style={iconStyle} />,
    SERVER: <StorageIcon style={iconStyle} />,
    TWITTER: <TwitterIcon style={iconStyle} />,
    VICTIM: <CrisisAlertIcon style={iconStyle} />,
    WALLETCLUSTER: <HubIcon style={iconStyle} />,
    EXCHANGE: <CurrencyExchangeIcon style={iconStyle} />,
    MULE: <DirectionsWalkIcon style={iconStyle} />,
    TOOLKIT: <BuildIcon style={iconStyle} />,
    LOCATION: <LocationOnIcon style={iconStyle} />,
    RESIDENTIAL: <HomeIcon style={iconStyle} />,
    MEDIA: <OndemandVideoIcon style={iconStyle} />,
    EVIDENCE: <FingerprintIcon style={iconStyle} />,
    EVENT: <EventIcon style={iconStyle} />,
    PROPAGANDA: <CampaignIcon style={iconStyle} />,
    YOUTUBE: <YouTubeIcon style={iconStyle} />,
    INSTAGRAM: <InstagramIcon style={iconStyle} />,
    LINKEDIN: <LinkedInIcon style={iconStyle} />,
    REDDIT: <RedditIcon style={iconStyle} />,
    TELEGRAM: <TelegramIcon style={iconStyle} />,
    WHATSAPP: <WhatsAppIcon style={iconStyle} />,
    GITHUB: <GitHubIcon style={iconStyle} />,
    TIKTOK: <MusicNoteIcon style={iconStyle} />,
    CAR: <DirectionsCarIcon style={iconStyle} />,
    ADDRESS: <LocationCityIcon style={iconStyle} />,
    OFFENCE: <GavelIcon style={iconStyle} />,
  };

  const IconJSX = nodeIcons[type] || <InfoIcon style={iconStyle} />;

  if (!background) return IconJSX;

  return (
    <span
      style={{
        backgroundColor: nodeColors[type] || "#777",
        alignSelf: "center",
        borderRadius: "50%",
        border: `1.5px solid white`,
        padding: "3px",
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <span style={{ color: 'white', display: 'flex' }}>
        {IconJSX}
      </span>
    </span>
  );
}