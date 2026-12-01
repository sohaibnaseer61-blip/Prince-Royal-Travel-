<?php
/**
 * Elementor Widget 7: Interactive Booking, Currency & Payment Preference Form.
 *
 * @package Prince_Royal_Travel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Prince_Royal_Booking_Currency_Widget extends \Elementor\Widget_Base {
	public function get_name() {
		return 'pr_booking_currency_widget';
	}

	public function get_title() {
		return esc_html__( 'Booking & Multi-Currency Form', 'prince-royal-travel' );
	}

	public function get_icon() {
		return 'eicon-form-horizontal';
	}

	public function get_categories() {
		return array( 'prince-royal-travel' );
	}

	protected function register_controls() {
		$this->start_controls_section(
			'section_booking',
			array( 'label' => esc_html__( 'Booking Form Copy', 'prince-royal-travel' ) )
		);

		$this->add_control(
			'heading',
			array(
				'label'   => esc_html__( 'Form Heading', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::TEXT,
				'default' => 'Book Rental Car, Tour or Transfer in Seconds',
			)
		);

		$this->add_control(
			'subtitle',
			array(
				'label'   => esc_html__( 'Subheading', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::TEXTAREA,
				'default' => 'Select pickup location, dates, currency (USD, AMD, EUR, GBP), and payment preference. Notifications go straight to email & WhatsApp.',
			)
		);

		$this->end_controls_section();
	}

	protected function render() {
		$s = $this->get_settings_for_display();
		?>
		<section id="pr-booking-section" class="pr-section pr-section-grey">
			<div class="pr-container">
				<div class="pr-form-card">
					<span class="pr-eyebrow">Direct Yerevan Dispatch</span>
					<h2><?php echo esc_html( $s['heading'] ); ?></h2>
					<p style="color:#4b5563; margin-bottom:1.5rem;"><?php echo esc_html( $s['subtitle'] ); ?></p>

					<form data-pr-inquiry-form class="pr-form-grid">
						<input type="text" name="websiteUrl" style="display:none;" tabindex="-1" autocomplete="off" />

						<div class="pr-field">
							<label for="pr-bk-name">Full Name</label>
							<input id="pr-bk-name" type="text" name="fullName" required placeholder="Your full name" />
						</div>

						<div class="pr-field">
							<label for="pr-bk-contact">Phone / WhatsApp or Email</label>
							<input id="pr-bk-contact" type="text" name="contact" required placeholder="+374 ... or email@domain.com" />
						</div>

						<div class="pr-field">
							<label for="pr-bk-svc">Service / Vehicle Category</label>
							<select id="pr-bk-svc" name="serviceType">
								<option value="Rental Car Services">Rental Car Services</option>
								<option value="Luxury Chauffeur Rental">Luxury Chauffeur Rental</option>
								<option value="Zvartnots Airport (EVN) Transfer">Zvartnots Airport (EVN) Transfer</option>
								<option value="Armenia Sightseeing Tour">Armenia Sightseeing Tour</option>
								<option value="Armenia Tour Package">Armenia Tour Package</option>
								<option value="Halal Food & Business Setup">Halal Food &amp; Business Setup</option>
							</select>
						</div>

						<div class="pr-field">
							<label for="pr-bk-pickup">Pickup Location</label>
							<input id="pr-bk-pickup" type="text" name="pickupLocation" value="Zvartnots International Airport (EVN)" />
						</div>

						<div class="pr-field">
							<label for="pr-bk-dest">Destination / Drop-off</label>
							<input id="pr-bk-dest" type="text" name="destination" value="Yerevan &amp; Armenia" />
						</div>

						<div class="pr-field">
							<label for="pr-bk-date">Pickup Date</label>
							<input id="pr-bk-date" type="date" name="pickupDate" required />
						</div>

						<div class="pr-field">
							<label for="pr-bk-time">Pickup Time</label>
							<input id="pr-bk-time" type="time" name="pickupTime" value="10:00" />
						</div>

						<div class="pr-field">
							<label for="pr-bk-return">Return Date</label>
							<input id="pr-bk-return" type="date" name="returnDate" />
						</div>

						<div class="pr-field">
							<label for="pr-bk-curr">Preferred Currency</label>
							<select id="pr-bk-curr" name="currency" data-pr-currency-input>
								<option value="USD">USD ($ US Dollar)</option>
								<option value="AMD">AMD (֏ Armenian Dram)</option>
								<option value="EUR">EUR (€ Euro)</option>
								<option value="GBP">GBP (£ British Pound)</option>
							</select>
						</div>

						<div class="pr-field">
							<label for="pr-bk-pay">Payment Preference</label>
							<select id="pr-bk-pay" name="paymentMethod">
								<option value="Pay on Arrival (Yerevan Desk)">Pay on Arrival in Yerevan</option>
								<option value="Online Card Link Request (Armenia Gateway)">Online Card Payment Link Request</option>
								<option value="Bank Wire / Invoice Settlement">Bank Wire / Corporate Invoice</option>
							</select>
						</div>

						<div class="pr-field pr-field-full">
							<label for="pr-bk-notes">Flight Number, Itinerary &amp; Requests</label>
							<textarea id="pr-bk-notes" name="notes" rows="3" placeholder="Tell us vehicle preference, child seats, Halal dining, or hotel pickup..."></textarea>
						</div>

						<div class="pr-field-full pr-actions" style="align-items:center;">
							<button type="submit" class="pr-btn pr-btn-gold">Submit Booking Inquiry</button>
							<a href="#" data-pr-wa-fallback target="_blank" rel="noopener noreferrer" class="pr-btn pr-btn-navy" style="display:none;">
								Send Details on WhatsApp
							</a>
							<span data-pr-form-status style="font-size:0.85rem; font-weight:600; color:#071B3A;"></span>
						</div>
					</form>
				</div>
			</div>
		</section>
		<?php
	}
}
