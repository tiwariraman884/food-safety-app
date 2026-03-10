import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Target, Users, Award, Shield, Globe } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8 xl:py-12">
      {/* Header */}
      <div className="mb-12 text-center">
        <Heart className="mx-auto mb-4 h-16 w-16 text-primary" />
        <h1 className="mb-4 text-4xl font-bold xl:text-5xl">About Food Safety & Health Hub</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Your trusted partner for safe and healthy eating worldwide
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="mb-12 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <Target className="mb-2 h-6 w-6 text-primary" />
            <CardTitle>Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              To empower individuals worldwide with evidence-based nutrition information, enabling them to make informed dietary decisions that support their health conditions and prevent disease through proper nutrition.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Globe className="mb-2 h-6 w-6 text-primary" />
            <CardTitle>Our Vision</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              A world where everyone has access to personalized, culturally-sensitive nutrition guidance that helps them achieve optimal health and manage chronic conditions effectively.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* What We Offer */}
      <div className="mb-12">
        <h2 className="mb-6 text-2xl font-bold text-center">What We Offer</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <Users className="mb-2 h-6 w-6 text-primary" />
              <CardTitle className="text-lg">Comprehensive Database</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              40+ health conditions, 30+ food allergens, and 500+ food items with detailed nutritional information
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Award className="mb-2 h-6 w-6 text-primary" />
              <CardTitle className="text-lg">Expert-Reviewed Content</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              All information is evidence-based and reviewed by registered dietitians and healthcare professionals
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="mb-2 h-6 w-6 text-primary" />
              <CardTitle className="text-lg">Privacy & Security</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              GDPR compliant, WCAG 2.1 AA accessible, and committed to protecting your health information
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Legal Sections */}
      <div className="space-y-6">
        <Card id="disclaimer">
          <CardHeader>
            <CardTitle>Medical Disclaimer</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>
              The information provided on Food Safety & Health Hub is for educational and informational purposes only. It is not intended as a substitute for professional medical advice, diagnosis, or treatment.
            </p>
            <p>
              Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on this website.
            </p>
          </CardContent>
        </Card>

        <Card id="privacy">
          <CardHeader>
            <CardTitle>Privacy Policy</CardTitle>
            <p className="text-sm text-muted-foreground mt-2">Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-2">1. Information We Collect</h3>
              <p className="mb-2">We collect information that you provide directly to us, including:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Account Information:</strong> Name, email address, username, and password when you create an account</li>
                <li><strong>Health Information:</strong> Responses to health questionnaires, dietary preferences, health conditions, and food allergies</li>
                <li><strong>Usage Data:</strong> Information about how you interact with our services, including pages visited, features used, and time spent</li>
                <li><strong>Device Information:</strong> IP address, browser type, operating system, and device identifiers</li>
                <li><strong>Communication Data:</strong> Messages you send to us through contact forms or support channels</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">2. How We Use Your Information</h3>
              <p className="mb-2">We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Provide personalized nutrition recommendations and health guidance</li>
                <li>Generate customized health reports and meal plans</li>
                <li>Improve and optimize our services and user experience</li>
                <li>Send you important updates, newsletters, and educational content (with your consent)</li>
                <li>Respond to your inquiries and provide customer support</li>
                <li>Ensure the security and integrity of our platform</li>
                <li>Comply with legal obligations and enforce our terms</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">3. Information Sharing and Disclosure</h3>
              <p className="mb-2">We do not sell, rent, or trade your personal information. We may share your information only in the following circumstances:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>With Your Consent:</strong> When you explicitly authorize us to share information</li>
                <li><strong>Service Providers:</strong> With trusted third-party service providers who assist in operating our platform (e.g., hosting, analytics) under strict confidentiality agreements</li>
                <li><strong>Legal Requirements:</strong> When required by law, court order, or governmental authority</li>
                <li><strong>Safety and Protection:</strong> To protect the rights, property, or safety of our users or the public</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets (with notice to affected users)</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">4. Data Security</h3>
              <p>
                We implement industry-standard security measures to protect your information, including encryption, secure servers, and regular security audits. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">5. Your Rights and Choices</h3>
              <p className="mb-2">You have the right to:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Access:</strong> Request a copy of your personal information</li>
                <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                <li><strong>Deletion:</strong> Request deletion of your account and associated data</li>
                <li><strong>Opt-Out:</strong> Unsubscribe from marketing communications at any time</li>
                <li><strong>Data Portability:</strong> Request your data in a machine-readable format</li>
                <li><strong>Withdraw Consent:</strong> Withdraw consent for data processing where applicable</li>
              </ul>
              <p className="mt-2">To exercise these rights, contact us at <a href="mailto:privacy@foodsafetyhub.com" className="text-primary hover:underline">privacy@foodsafetyhub.com</a></p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">6. Cookies and Tracking Technologies</h3>
              <p>
                We use cookies and similar technologies to enhance your experience, analyze usage patterns, and personalize content. You can control cookie preferences through your browser settings. See our Cookie Policy below for more details.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">7. Children's Privacy</h3>
              <p>
                Our services are not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">8. International Data Transfers</h3>
              <p>
                Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your information in accordance with this Privacy Policy and applicable laws.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">9. Data Retention</h3>
              <p>
                We retain your information for as long as necessary to provide our services and fulfill the purposes outlined in this policy, unless a longer retention period is required by law. Health questionnaire data is retained for 3 years or until you request deletion.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">10. Changes to This Policy</h3>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of significant changes by email or through a prominent notice on our website. Your continued use of our services after changes constitutes acceptance of the updated policy.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">11. Contact Us</h3>
              <p>
                For questions about this Privacy Policy or our privacy practices, contact us at:
              </p>
              <p className="mt-2">
                Email: <a href="mailto:privacy@foodsafetyhub.com" className="text-primary hover:underline">privacy@foodsafetyhub.com</a><br />
                Address: 123 Health Street, Medical District, Mumbai, Maharashtra 400001, India
              </p>
            </div>
          </CardContent>
        </Card>

        <Card id="terms">
          <CardHeader>
            <CardTitle>Terms of Service</CardTitle>
            <p className="text-sm text-muted-foreground mt-2">Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-2">1. Acceptance of Terms</h3>
              <p>
                By accessing and using Food Safety & Health Hub ("the Service"), you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">2. Description of Service</h3>
              <p>
                Food Safety & Health Hub provides educational resources, nutrition calculators, health questionnaires, meal plans, and information about food safety and health conditions. The Service is designed to support informed dietary decisions but does not replace professional medical advice.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">3. User Accounts</h3>
              <p className="mb-2">When creating an account, you agree to:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Provide accurate, current, and complete information</li>
                <li>Maintain the security of your password and account</li>
                <li>Notify us immediately of any unauthorized access or security breach</li>
                <li>Accept responsibility for all activities under your account</li>
                <li>Not share your account credentials with others</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">4. Acceptable Use</h3>
              <p className="mb-2">You agree NOT to:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Use the Service for any illegal or unauthorized purpose</li>
                <li>Violate any laws, regulations, or third-party rights</li>
                <li>Transmit viruses, malware, or harmful code</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Scrape, copy, or reproduce content without permission</li>
                <li>Impersonate others or provide false information</li>
                <li>Harass, abuse, or harm other users</li>
                <li>Use automated systems (bots) without authorization</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">5. Intellectual Property</h3>
              <p>
                All content, features, and functionality of the Service, including text, graphics, logos, images, and software, are owned by Food Safety & Health Hub or its licensors and are protected by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, modify, or create derivative works without our written permission.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">6. User-Generated Content</h3>
              <p>
                By submitting content (e.g., comments, reviews, feedback), you grant us a non-exclusive, worldwide, royalty-free license to use, reproduce, modify, and display such content in connection with the Service. You represent that you own or have rights to any content you submit.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">7. Medical Disclaimer</h3>
              <p>
                The information provided through the Service is for educational purposes only and is not intended as medical advice, diagnosis, or treatment. Always consult qualified healthcare professionals before making health-related decisions. See our full Medical Disclaimer above.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">8. Limitation of Liability</h3>
              <p>
                To the fullest extent permitted by law, Food Safety & Health Hub and its affiliates, officers, employees, and partners shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or health outcomes, arising from your use of the Service.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">9. Disclaimer of Warranties</h3>
              <p>
                The Service is provided "as is" and "as available" without warranties of any kind, either express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement. We do not guarantee that the Service will be uninterrupted, secure, or error-free.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">10. Indemnification</h3>
              <p>
                You agree to indemnify and hold harmless Food Safety & Health Hub from any claims, damages, losses, liabilities, and expenses (including legal fees) arising from your use of the Service, violation of these Terms, or infringement of any rights of another party.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">11. Termination</h3>
              <p>
                We reserve the right to suspend or terminate your account and access to the Service at our discretion, without notice, for conduct that violates these Terms or is harmful to other users, us, or third parties, or for any other reason.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">12. Changes to Terms</h3>
              <p>
                We may modify these Terms at any time. We will notify users of material changes via email or prominent notice on the Service. Your continued use after changes constitutes acceptance of the modified Terms.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">13. Governing Law</h3>
              <p>
                These Terms are governed by the laws of India. Any disputes shall be resolved in the courts of Mumbai, Maharashtra, India.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">14. Contact Information</h3>
              <p>
                For questions about these Terms, contact us at:
              </p>
              <p className="mt-2">
                Email: <a href="mailto:legal@foodsafetyhub.com" className="text-primary hover:underline">legal@foodsafetyhub.com</a><br />
                Address: 123 Health Street, Medical District, Mumbai, Maharashtra 400001, India
              </p>
            </div>
          </CardContent>
        </Card>

        <Card id="cookies">
          <CardHeader>
            <CardTitle>Cookie Policy</CardTitle>
            <p className="text-sm text-muted-foreground mt-2">Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-2">1. What Are Cookies?</h3>
              <p>
                Cookies are small text files stored on your device when you visit a website. They help websites remember your preferences, improve functionality, and provide analytics about how the site is used. Cookies do not contain personal information unless you have provided it.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">2. Types of Cookies We Use</h3>
              
              <div className="mt-3">
                <h4 className="font-semibold text-foreground mb-1">Essential Cookies (Required)</h4>
                <p className="mb-2">These cookies are necessary for the website to function properly and cannot be disabled:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li><strong>Authentication:</strong> Keep you logged in during your session</li>
                  <li><strong>Security:</strong> Protect against fraudulent activity and ensure secure connections</li>
                  <li><strong>Load Balancing:</strong> Distribute traffic across servers for optimal performance</li>
                </ul>
              </div>

              <div className="mt-3">
                <h4 className="font-semibold text-foreground mb-1">Functional Cookies (Optional)</h4>
                <p className="mb-2">These cookies enhance functionality and personalization:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li><strong>Preferences:</strong> Remember your language, theme, and display settings</li>
                  <li><strong>User Interface:</strong> Store your calculator inputs and questionnaire progress</li>
                  <li><strong>Accessibility:</strong> Remember accessibility preferences like font size</li>
                </ul>
              </div>

              <div className="mt-3">
                <h4 className="font-semibold text-foreground mb-1">Analytics Cookies (Optional)</h4>
                <p className="mb-2">These cookies help us understand how visitors use our site:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li><strong>Usage Statistics:</strong> Track page views, session duration, and bounce rates</li>
                  <li><strong>Performance Monitoring:</strong> Identify technical issues and slow-loading pages</li>
                  <li><strong>Feature Analytics:</strong> Understand which features are most valuable to users</li>
                </ul>
              </div>

              <div className="mt-3">
                <h4 className="font-semibold text-foreground mb-1">Marketing Cookies (Optional)</h4>
                <p className="mb-2">These cookies are used to deliver relevant content and advertisements:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li><strong>Personalization:</strong> Show content relevant to your health interests</li>
                  <li><strong>Campaign Tracking:</strong> Measure effectiveness of our outreach efforts</li>
                  <li><strong>Social Media:</strong> Enable sharing and integration with social platforms</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">3. Third-Party Cookies</h3>
              <p className="mb-2">We may use third-party services that set their own cookies:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Analytics Providers:</strong> Google Analytics (anonymized IP addresses)</li>
                <li><strong>Content Delivery Networks:</strong> For faster loading of images and resources</li>
                <li><strong>Social Media Platforms:</strong> For sharing buttons and embedded content</li>
              </ul>
              <p className="mt-2">These third parties have their own privacy policies governing their use of cookies.</p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">4. Cookie Duration</h3>
              <p className="mb-2">Cookies may be:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Session Cookies:</strong> Temporary cookies deleted when you close your browser</li>
                <li><strong>Persistent Cookies:</strong> Remain on your device for a set period (typically 30 days to 2 years) or until you delete them</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">5. Managing Your Cookie Preferences</h3>
              <p className="mb-2">You have several options to control cookies:</p>
              
              <div className="mt-3">
                <h4 className="font-semibold text-foreground mb-1">Browser Settings</h4>
                <p className="mb-2">Most browsers allow you to:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>View and delete cookies</li>
                  <li>Block third-party cookies</li>
                  <li>Block all cookies (may affect site functionality)</li>
                  <li>Clear cookies when closing the browser</li>
                </ul>
                <p className="mt-2">Instructions for popular browsers:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Chrome</a></li>
                  <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Mozilla Firefox</a></li>
                  <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Safari</a></li>
                  <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Microsoft Edge</a></li>
                </ul>
              </div>

              <div className="mt-3">
                <h4 className="font-semibold text-foreground mb-1">Our Cookie Consent Tool</h4>
                <p>
                  When you first visit our site, you'll see a cookie consent banner where you can accept all cookies, reject optional cookies, or customize your preferences. You can change these settings at any time through your account preferences.
                </p>
              </div>

              <div className="mt-3">
                <h4 className="font-semibold text-foreground mb-1">Opt-Out Tools</h4>
                <p className="mb-2">For analytics and advertising cookies, you can use:</p>
                <ul className="list-disc pl-6 space-y-1">
                  <li><a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Analytics Opt-out Browser Add-on</a></li>
                  <li><a href="https://optout.networkadvertising.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Network Advertising Initiative Opt-Out</a></li>
                  <li><a href="https://www.youronlinechoices.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Your Online Choices (EU)</a></li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">6. Impact of Disabling Cookies</h3>
              <p className="mb-2">Disabling cookies may affect your experience:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>You may need to log in repeatedly</li>
                <li>Your preferences and settings won't be saved</li>
                <li>Some features may not work properly</li>
                <li>Personalized recommendations may be less relevant</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">7. Updates to This Policy</h3>
              <p>
                We may update this Cookie Policy to reflect changes in technology, legislation, or our practices. We will notify you of significant changes through our website or by email.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">8. Contact Us</h3>
              <p>
                For questions about our use of cookies, contact us at:
              </p>
              <p className="mt-2">
                Email: <a href="mailto:privacy@foodsafetyhub.com" className="text-primary hover:underline">privacy@foodsafetyhub.com</a><br />
                Address: 123 Health Street, Medical District, Mumbai, Maharashtra 400001, India
              </p>
            </div>
          </CardContent>
        </Card>

        <Card id="accessibility">
          <CardHeader>
            <CardTitle>Accessibility Statement</CardTitle>
            <p className="text-sm text-muted-foreground mt-2">Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-2">Our Commitment</h3>
              <p>
                Food Safety & Health Hub is committed to ensuring digital accessibility for people with disabilities. We continually improve the user experience for everyone and apply relevant accessibility standards to ensure our website is accessible to all users, regardless of ability or technology.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">Conformance Standards</h3>
              <p className="mb-2">
                We strive to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards. These guidelines explain how to make web content more accessible for people with disabilities and user-friendly for everyone.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">Accessibility Features</h3>
              <p className="mb-2">Our website includes the following accessibility features:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Keyboard Navigation:</strong> Full functionality accessible via keyboard</li>
                <li><strong>Screen Reader Compatibility:</strong> Semantic HTML and ARIA labels for assistive technologies</li>
                <li><strong>Color Contrast:</strong> Sufficient contrast ratios for text and interactive elements</li>
                <li><strong>Resizable Text:</strong> Text can be resized up to 200% without loss of functionality</li>
                <li><strong>Alternative Text:</strong> Descriptive alt text for all meaningful images</li>
                <li><strong>Clear Navigation:</strong> Consistent navigation structure across all pages</li>
                <li><strong>Focus Indicators:</strong> Visible focus indicators for keyboard navigation</li>
                <li><strong>Responsive Design:</strong> Adapts to different screen sizes and orientations</li>
                <li><strong>Skip Links:</strong> Skip to main content links for efficient navigation</li>
                <li><strong>Form Labels:</strong> Clear labels and instructions for all form fields</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">Assistive Technologies</h3>
              <p className="mb-2">Our website is designed to be compatible with:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Screen readers (JAWS, NVDA, VoiceOver, TalkBack)</li>
                <li>Screen magnification software</li>
                <li>Speech recognition software</li>
                <li>Alternative input devices</li>
                <li>Browser accessibility features</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">Known Limitations</h3>
              <p className="mb-2">
                Despite our efforts, some content may not yet be fully accessible. We are aware of the following limitations and are working to address them:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Some third-party embedded content may not be fully accessible</li>
                <li>Certain PDF documents may require updates for full accessibility</li>
                <li>Some complex interactive features are being enhanced for better accessibility</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">Ongoing Efforts</h3>
              <p className="mb-2">We are continuously working to improve accessibility through:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Regular accessibility audits and testing</li>
                <li>User feedback and testing with people with disabilities</li>
                <li>Staff training on accessibility best practices</li>
                <li>Monitoring and implementing new accessibility standards</li>
                <li>Updating content and features to meet evolving guidelines</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">Feedback and Assistance</h3>
              <p>
                We welcome your feedback on the accessibility of Food Safety & Health Hub. If you encounter any accessibility barriers or have suggestions for improvement, please contact us:
              </p>
              <p className="mt-2">
                Email: <a href="mailto:accessibility@foodsafetyhub.com" className="text-primary hover:underline">accessibility@foodsafetyhub.com</a><br />
                Phone: +91-XXXX-XXXXXX<br />
                Address: 123 Health Street, Medical District, Mumbai, Maharashtra 400001, India
              </p>
              <p className="mt-2">
                We aim to respond to accessibility feedback within 5 business days and to provide a resolution or alternative within 10 business days.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">Third-Party Content</h3>
              <p>
                Some content on our website may be provided by third parties. While we strive to ensure all content meets accessibility standards, we may not have full control over third-party content. We encourage third-party content providers to make their content accessible.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">Formal Complaints</h3>
              <p>
                If you are not satisfied with our response to your accessibility concern, you may file a formal complaint with:
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li>Our internal accessibility coordinator at <a href="mailto:accessibility@foodsafetyhub.com" className="text-primary hover:underline">accessibility@foodsafetyhub.com</a></li>
                <li>Relevant regulatory authorities in your jurisdiction</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-2">Assessment and Testing</h3>
              <p>
                This accessibility statement was last reviewed on {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}. Our website was assessed using a combination of automated testing tools and manual evaluation by accessibility experts.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
