import { FlaskConical, HelpCircle, Keyboard, Microscope, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function HelpPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-[#1B2B27] dark:text-[#E6F5EA]">
          How CyanoScan Works &amp; Scientific Scope
        </h1>
        <p className="text-xs text-[#8A9A95]">
          2-minute, chemical-free optical screening for gas-vesicle-bearing cyanobacteria
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card className="space-y-3">
          <CardHeader className="mb-0">
            <div className="flex items-center gap-2">
              <Microscope className="h-4 w-4 text-[#1E3A8A] dark:text-[#3B82F6]" />
              <CardTitle>Pressure-Pulse Optical Principle</CardTitle>
            </div>
            <Badge tone="green">Core Mechanism</Badge>
          </CardHeader>
          <ol className="list-decimal space-y-2 pl-4 text-xs leading-relaxed text-[#5E706A] dark:text-[#96B0A8]">
            <li>
              <strong>Flow Capture:</strong> Water from the reservoir intake passes continuously through a clear optical observation tube.
            </li>
            <li>
              <strong>Pre-Pulse Baseline:</strong> A macro camera tracks each suspended colony or particle before actuation. Buoyant cyanobacteria such as <em>Microcystis</em> contain gas vesicles (tiny gas-filled protein pockets).
            </li>
            <li>
              <strong>Short Pressure Pulse:</strong> A brief hydraulic pressure pulse (~380 kPa, 45 ms) collapses the gas vesicles without adding any chemical reagents.
            </li>
            <li>
              <strong>Post-Pulse Tracking:</strong> Gas-vesicle-bearing particles undergo a measurable optical brightness/contrast shift and begin to sink (+Δvz). Harmless green algae and mineral silt remain optically unchanged.
            </li>
          </ol>
        </Card>

        <Card className="space-y-3">
          <CardHeader className="mb-0">
            <div className="flex items-center gap-2">
              <FlaskConical className="h-4 w-4 text-[#1E3A8A] dark:text-[#3B82F6]" />
              <CardTitle>Honest Scope &amp; Lab Confirmation</CardTitle>
            </div>
            <Badge tone="warning">Confirmation Required</Badge>
          </CardHeader>
          <ul className="space-y-2 text-xs leading-relaxed text-[#5E706A] dark:text-[#96B0A8]">
            <li>
              <strong>Potential Toxin Screening:</strong> CyanoScan flags gas-vesicle-containing cyanobacteria that are potential toxin producers. Not every <em>Microcystis</em> strain produces cyanotoxins.
            </li>
            <li>
              <strong>Confirmatory Testing:</strong> Any flagged alert still requires confirmatory toxin analysis via <strong>ELISA</strong> or <strong>LC-MS</strong> before issuing regulatory toxin advisories.
            </li>
            <li>
              <strong>Experimental Validation Path:</strong> Prototypes are validated first on hollow-vesicle simulants, then on cultured <em>Microcystis</em> once biosafety lab approval is granted.
            </li>
            <li>
              <strong>Measured Signature:</strong> The exact direction and magnitude of the post-pulse brightness shift are measured experimentally on each optical rig rather than assumed.
            </li>
          </ul>
        </Card>

        <Card className="space-y-3">
          <CardHeader className="mb-0">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#1E3A8A] dark:text-[#3B82F6]" />
              <CardTitle>Future Work •Optical-Motion Extensions</CardTitle>
            </div>
            <Badge tone="teal">Roadmap</Badge>
          </CardHeader>
          <p className="text-xs leading-relaxed text-[#5E706A] dark:text-[#96B0A8]">
            The same differential before/after optical-motion tracking pipeline can generalize beyond aquatic gas-vesicle screening鈥攆or example, laser-speckle micro-vibration detection for structural timber pests (such as termite chewing signals). Because dry-wood chewing signals are very weak and sensitive to ambient vibration, laser-speckle pest sensing is maintained strictly as future work rather than active field screening.
          </p>
        </Card>

        <Card className="space-y-3">
          <CardHeader className="mb-0">
            <div className="flex items-center gap-2">
              <Keyboard className="h-4 w-4 text-[#1E3A8A] dark:text-[#3B82F6]" />
              <CardTitle>Accessibility &amp; Keyboard Shortcuts</CardTitle>
            </div>
            <HelpCircle className="h-4 w-4 text-[#8A9A95]" />
          </CardHeader>
          <div className="space-y-2 text-xs text-[#5E706A] dark:text-[#96B0A8]">
            <p>
              • Every risk dot, bounding box, and status badge pairs color with explicit icons and text labels.
            </p>
            <p>
              • Use <kbd className="rounded bg-[#DBEAFE] px-1.5 py-0.5 font-mono text-[#1E3A8A]">Tab</kbd> to navigate widgets, <kbd className="rounded bg-[#DBEAFE] px-1.5 py-0.5 font-mono text-[#1E3A8A]">←</kbd>/<kbd className="rounded bg-[#DBEAFE] px-1.5 py-0.5 font-mono text-[#1E3A8A]">→</kbd> on before/after sliders, and <kbd className="rounded bg-[#DBEAFE] px-1.5 py-0.5 font-mono text-[#1E3A8A]">Esc</kbd> to close particle drawers.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
