import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function FoodSafetyStandardsPage() {
  return (
    <div className="container mx-auto px-4 py-8 xl:py-12">
      <div className="mb-8 text-center animate-fade-in-up">
        <h1 className="mb-4 text-4xl font-bold xl:text-5xl bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
          Food Safety Standards
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          International Food Safety Standards: 2025-2026 Strategic Update
        </p>
        <p className="mx-auto max-w-3xl mt-4 text-md text-muted-foreground">
          Ensuring the reliability of food safety information requires adhering to the latest science-based regulations. Global authorities have recently implemented significant changes to address emerging risks from climate change, digital supply chains, and new food technologies.
        </p>
      </div>

      <div className="space-y-8">
        {/* 1. Global: Codex Alimentarius (FAO/WHO) Updates */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">1. Global: Codex Alimentarius (FAO/WHO) Updates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              The 48th Session of the Codex Alimentarius Commission (November 2025) adopted over 500 new provisions to protect consumer health.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>
                <strong>Stricter Lead Limits:</strong> New maximum levels (MLs) for lead were established for several spices and dried culinary herbs (e.g., 2.5 mg/kg for dried bark spices). This is a direct effort to reduce neurotoxic exposure in global diets.
              </li>
              <li>
                <strong>Aflatoxin Reduction:</strong> A revised Code of Practice was adopted to reduce aflatoxin (a potent liver carcinogen) in peanuts, focusing on climate-smart harvesting and storage techniques.
              </li>
              <li>
                <strong>Fresh Dates Standard:</strong> After a decade of development, the first international safety and quality standard for fresh dates was finalized, ensuring uniform safety for this globally traded fruit.
              </li>
              <li>
                <strong>AI in Food Safety:</strong> Codex has officially begun integrating Artificial Intelligence (AI) into its foresight activities to predict foodborne outbreaks before they occur.
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* 2. European Union: The "Green" Safety Shift */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">2. European Union: The "Green" Safety Shift</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              The EU is leading a transition toward sustainability without compromising safety, specifically through Regulation (EU) 2025/351.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>
                <strong>Recycled Plastic Safety:</strong> As of 2025, stricter purity requirements apply to recycled plastics in contact with food. Manufacturers must now prove that decontamination processes remove non-intentionally added substances (NIAS).
              </li>
              <li>
                <strong>Listeria Zero-Tolerance:</strong> The EU has tightened Listeria limits. Unless a producer can scientifically prove the bacteria won't grow during the shelf life, the standard is now "not detectable in 25g."
              </li>
              <li>
                <strong>Novel Foods & Supplements:</strong> New EFSA regulations (effective February 2025) require stricter risk assessments for products derived from "synthetic biology" (e.g., lab-grown proteins) and set mandatory upper safety limits for bioactive compounds in supplements.
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* 3. United States: FDA Traceability & Modernization */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">3. United States: FDA Traceability & Modernization</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              The FDA is moving toward a fully digital "farm-to-fork" tracking system under the Food Safety Modernization Act (FSMA).
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>
                <strong>The Traceability Rule (Rule 204):</strong> While full compliance for some items is extended to 2026–2028, the FDA has finalized the list of "High-Risk Foods" (including nut butters, leafy greens, and shell eggs) that require digital record-keeping of every movement in the supply chain.
              </li>
              <li>
                <strong>Agricultural Water Standards:</strong> New 2025 rules require farms to conduct annual "Agricultural Water Assessments" to identify and mitigate risks from nearby animal activity or runoff, preventing contamination at the source.
              </li>
              <li>
                <strong>"Healthy" Label Redefinition:</strong> The FDA is finalizing a new definition for the "Healthy" claim on food packaging, aligning it with current nutrition science (e.g., focusing on nutrient density rather than just low fat).
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* 4. Emerging Tech: "Digital Twins" and Omics */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">4. Emerging Tech: "Digital Twins" and Omics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              A major shift in 2025–2026 is the use of Whole Genome Sequencing (WGS) and Omics-based technologies in risk assessment.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>
                <strong>Rapid Detection:</strong> Instead of waiting days for cultures to grow, regulators now use genetic fingerprinting to link a single case of food poisoning to a specific farm or factory within hours.
              </li>
              <li>
                <strong>Smart Labels:</strong> Introduction of QR-code-based labeling that allows consumers to see real-time safety data, including the exact farm of origin and pesticide residue test results.
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Summary Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Summary for the Public</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-4 py-2 rounded-tl-lg">Category</th>
                    <th className="px-4 py-2">Key Change (2025-2026)</th>
                    <th className="px-4 py-2 rounded-tr-lg">Impact on You</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr>
                    <td className="px-4 py-2 font-medium">Contaminants</td>
                    <td className="px-4 py-2">Lower limits for Lead and Aflatoxins.</td>
                    <td className="px-4 py-2">Safer spices, grains, and nuts.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-medium">Packaging</td>
                    <td className="px-4 py-2">High purity standards for recycled plastics.</td>
                    <td className="px-4 py-2">Reduced chemical migration from eco-packaging.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-medium">Transparency</td>
                    <td className="px-4 py-2">Mandatory digital traceability for high-risk foods.</td>
                    <td className="px-4 py-2">Faster recalls and clearer origin info.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-medium">Innovation</td>
                    <td className="px-4 py-2">Stricter vetting for lab-grown/novel foods.</td>
                    <td className="px-4 py-2">Safety assurance for "future foods."</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Information compiled from FAO, WHO (Codex Alimentarius), EFSA, and FDA 2024-2026 regulatory bulletins.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
