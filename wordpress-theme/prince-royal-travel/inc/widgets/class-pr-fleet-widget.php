<?php
/**
 * Elementor Widget 3: Rental Car Fleet with Multi-Currency Conversion & Editable Rate Placeholders.
 *
 * @package Prince_Royal_Travel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Prince_Royal_Fleet_Widget extends \Elementor\Widget_Base {
	public function get_name() {
		return 'pr_fleet_widget';
	}

	public function get_title() {
		return esc_html__( 'Prince Royal Rental Fleet', 'prince-royal-travel' );
	}

	public function get_icon() {
		return 'eicon-price-table';
	}

	public function get_categories() {
		return array( 'prince-royal-travel' );
	}

	protected function register_controls() {
		$this->start_controls_section(
			'section_fleet',
			array( 'label' => esc_html__( 'Vehicle Categories', 'prince-royal-travel' ) )
		);

		$this->add_control(
			'heading',
			array(
				'label'   => esc_html__( 'Section Title', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::TEXT,
				'default' => 'Rental Vehicle Categories (Yerevan & Airport EVN)',
			)
		);

		$repeater = new \Elementor\Repeater();
		$repeater->add_control( 'name', array( 'label' => 'Category Name', 'type' => \Elementor\Controls_Manager::TEXT, 'default' => 'Luxury Executive Sedan' ) );
		$repeater->add_control( 'tier', array( 'label' => 'Tier / Mode', 'type' => \Elementor\Controls_Manager::TEXT, 'default' => 'Chauffeur / Self-Drive' ) );
		$repeater->add_control( 'usd_rate', array( 'label' => 'Numeric USD Base (Leave blank for custom placeholder)', 'type' => \Elementor\Controls_Manager::TEXT, 'default' => '' ) );
		$repeater->add_control( 'rate_placeholder', array( 'label' => 'Editable Rate Placeholder', 'type' => \Elementor\Controls_Manager::TEXT, 'default' => 'Editable Daily Rate — Confirm in Admin' ) );
		$repeater->add_control( 'specs', array( 'label' => 'Specifications Summary', 'type' => \Elementor\Controls_Manager::TEXT, 'default' => 'Up to 4 Passengers · Automatic · Climate Control' ) );
		$repeater->add_control( 'photo', array( 'label' => 'Vehicle Image', 'type' => \Elementor\Controls_Manager::MEDIA ) );

		$this->add_control(
			'vehicles',
			array(
				'label'       => esc_html__( 'Fleet List', 'prince-royal-travel' ),
				'type'        => \Elementor\Controls_Manager::REPEATER,
				'fields'      => $repeater->get_controls(),
				'title_field' => '{{{ name }}}',
				'default'     => array(
					array(
						'name'             => 'Economy & City Hatchbacks',
						'tier'             => 'Self-Drive Ready',
						'usd_rate'         => '',
						'rate_placeholder' => 'Custom Quote — Confirm Dates',
						'specs'            => 'Up to 4 Passengers · Automatic · Fuel-Efficient',
					),
					array(
						'name'             => 'Luxury Sedans & Executive Class',
						'tier'             => 'Chauffeur or Self-Drive',
						'usd_rate'         => '',
						'rate_placeholder' => 'Custom Quote — Confirm Dates',
						'specs'            => 'Up to 4 Passengers · VIP Airport EVN Ready',
					),
					array(
						'name'             => 'Mountain 4x4 SUVs & Family Vans',
						'tier'             => 'Chauffeur / Self-Drive',
						'usd_rate'         => '',
						'rate_placeholder' => 'Custom Quote — Confirm Dates',
						'specs'            => '5–7 Passengers · Lake Sevan & Tatev Mountain Capable',
					),
				),
			)
		);

		$this->end_controls_section();
	}

	protected function render() {
		$s         = $this->get_settings_for_display();
		$wa_digits = preg_replace( '/\D+/', '', get_theme_mod( 'pr_whatsapp_number', '+374 93 365598' ) );
		?>
		<section class="pr-section">
			<div class="pr-container">
				<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:1rem;">
					<div>
						<span class="pr-eyebrow">Chauffeur &amp; Self-Drive</span>
						<h2><?php echo esc_html( $s['heading'] ); ?></h2>
					</div>
					<div>
						<label for="pr-fleet-curr" style="font-size:0.75rem; font-weight:600; margin-right:0.5rem;">Display Currency:</label>
						<select id="pr-fleet-curr" class="pr-currency-select" data-pr-currency-switch>
							<option value="USD">USD ($)</option>
							<option value="AMD">AMD (֏)</option>
							<option value="EUR">EUR (€)</option>
							<option value="GBP">GBP (£)</option>
						</select>
					</div>
				</div>

				<div class="pr-grid" style="margin-top:2rem;">
					<?php foreach ( $s['vehicles'] as $car ) : ?>
						<?php
						$usd_val = trim( $car['usd_rate'] );
						$wa_msg  = rawurlencode( 'Hello Prince Royal Travel, I would like availability and a quote for: ' . $car['name'] );
						?>
						<article class="pr-card">
							<?php if ( ! empty( $car['photo']['url'] ) ) : ?>
								<div class="pr-card-media">
									<img src="<?php echo esc_url( $car['photo']['url'] ); ?>" alt="<?php echo esc_attr( $car['name'] ); ?>" loading="lazy" />
									<span class="pr-badge"><?php echo esc_html( $car['tier'] ); ?></span>
								</div>
							<?php endif; ?>
							<div class="pr-card-body">
								<span class="pr-eyebrow" data-pr-base-usd="<?php echo esc_attr( $usd_val ); ?>" data-pr-fallback="<?php echo esc_attr( $car['rate_placeholder'] ); ?>">
									<?php echo esc_html( $car['rate_placeholder'] ); ?>
								</span>
								<h3><?php echo esc_html( $car['name'] ); ?></h3>
								<p style="font-size:0.88rem; color:#4b5563;"><?php echo esc_html( $car['specs'] ); ?></p>
								<div class="pr-actions" style="margin-top:auto; padding-top:0.75rem;">
									<a class="pr-btn pr-btn-gold" href="#pr-booking-section">Request Vehicle</a>
									<a
										class="pr-btn pr-btn-navy"
										href="https://wa.me/<?php echo esc_attr( $wa_digits ); ?>?text=<?php echo esc_attr( $wa_msg ); ?>"
										target="_blank"
										rel="noopener noreferrer"
									>
										WhatsApp
									</a>
								</div>
							</div>
						</article>
					<?php endforeach; ?>
				</div>
			</div>
		</section>
		<?php
	}
}
