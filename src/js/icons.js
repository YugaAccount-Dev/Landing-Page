import { createElement, createIcons } from "lucide";
import {
  Aperture, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Bell,
  CalendarClock, CalendarDays, ChartNoAxesColumnIncreasing,
  ChartNoAxesCombined, Check, CheckSquare, ChevronDown, ChevronsUpDown,
  CircleCheck, CircleDot, Command, Eye, EyeOff, Focus, FolderKanban,
  Hexagon, Info, Instagram, LayoutDashboard, Linkedin, ListChecks, Menu,
  Minus, MoreHorizontal, PanelsTopLeft, Play, Plus, Search, Settings2,
  Scan, Sparkles, Triangle, TrendingUp, Twitter, UserRound, UsersRound, X,
} from "lucide";

const icons = {
  Aperture, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Bell,
  CalendarClock, CalendarDays, ChartNoAxesColumnIncreasing,
  ChartNoAxesCombined, Check, CheckSquare, ChevronDown, ChevronsUpDown,
  CircleCheck, CircleDot, Command, Eye, EyeOff, Focus, FolderKanban,
  Hexagon, Info, Instagram, LayoutDashboard, Linkedin, ListChecks, Menu,
  Minus, MoreHorizontal, PanelsTopLeft, Play, Plus, Search, Settings2,
  Scan, Sparkles, Triangle, TrendingUp, Twitter, UserRound, UsersRound, X,
};

export function initIcons() {
  createIcons({ icons });
}

export function replaceIcon(current, icon) {
  const replacement = createElement(icon);
  replacement.setAttribute("aria-hidden", "true");
  current.replaceWith(replacement);
}
