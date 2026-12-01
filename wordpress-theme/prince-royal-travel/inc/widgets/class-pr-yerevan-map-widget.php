<?php
/**
 * Elementor Widget 8: Interactive Yerevan & Armenia Map + Dispatch Desk Info.
 *
 * @package Prince_Royal_Travel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Prince_Royal_Yerevan_Map_Widget extends \Elementor\Widget_Base {
	public function get_name() {
		return 'pr_yerevan_map_widget';
	}

	public function get_title() {
		return esc_html__( 'Yerevan Service Map & Desk', 'prince-royal-travel' );
	}

	public function get_icon() {
		return 'eicon-google-maps';
	}

	public function get_categories() {
		return array( 'prince-royal-travel' );
	}

	protected function register_controls() {
		$this->start_controls_section(
			'section_map',
			array( 'label' => esc_html__( 'Map & Service Hubs', 'prince-royal-travel' ) )
		);

		$this->add_control(
			'heading',
			array(
				'label'   => esc_html__( 'Section Title', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::TEXT,
				'default' => 'Yerevan Operations Hub & Armenia Tour Routes',
			)
		);

		$this->add_control(
			'description',
			array(
				'label'   => esc_html__( 'Subtitle', 'prince-royal-travel' ),
				'type'    => \Elementor\Controls_Manager::TEXTAREA,
				'default' => 'Covering Yerevan, Zvartnots Airport (EVN), Lake Sevan, Garni, Geghard, Dilijan, Tsaghkadzor, and Tatev Monastery.',
			)
		);

		$this->end_controls_section();
	}

	protected function render() {
		$s         = $this->get_settings_for_display();
		$maps_key  = sanitize_text_field( get_theme_mod( 'pr_google_maps_api_key', '' ) );
		$phone     = get_theme_mod( 'pr_whatsapp_number', '+374 93 365598' );
		$email     = get_theme_mod( 'pr_contact_email', 'Mrtasleem786@gmail.com' );
		$wa_digits = preg_replace( '/\D+/', '', $phone );
		?>
		<section class="pr-section">
			<div class="pr-container pr-grid-2" style="align-items:stretch;">
				<div style="display:flex; flex-direction:column; justify-content:center; gap:1rem;">
					<span class="pr-eyebrow">Yerevan, Armenia</span>
					<h2><?php echo esc_html( $s['heading'] ); ?></h2>
					<p style="color:#4b5563;"><?php echo esc_html( $s['description'] ); ?></p>
					<ul style="list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:0.45rem; font-size:0.9rem;">
						<li><strong>Headquarters:</strong> Yerevan, Armenia (40.1776° N, 44.5126° E)</li>
						<li><strong>Airport Arrival Gate:</strong> Zvartnots International Airport (EVN)</li>
						<li><strong>WhatsApp / Phone:</strong> <a href="tel:+<?php echo esc_attr( $wa_digits ); ?>"><?php echo esc_html( $phone ); ?></a></li>
						<li><strong>Reservations Email:</strong> <a href="mailto:<?php echo esc_attr( $email ); ?>"><?php echo esc_html( $email ); ?></a></li>
					</ul>
				</div>

				<div style="border-radius:16px; overflow:hidden; border:1px solid var(--pr-border); min-height:360px; background:#071B3A; color:#fff; display:flex; align-items:center; justify-content:center;">
					<?php if ( ! empty( $maps_key ) ) : ?>
						<iframe
							title="Prince Royal Travel Yerevan Service Area Map"
							width="100%"
							height="100%"
							style="border:0; min-height:360px;"
							loading="lazy"
							referrerpolicy="no-referrer-when-downgrade"
							src="<?php echo esc_url( 'https://www.google.com/maps/embed/v1/place?key=' . rawurlencode( $maps_key ) . '&q=Republic+Square,Yerevan,Armenia&zoom=11' ); ?>"
						></iframe>
					<?php else : ?>
						<div style="padding:2rem; text-align:center;">
							<span class="pr-eyebrow">Interactive Google Map Ready</span>
							<h3 style="color:#fff;">Yerevan &amp; Armenia Route Network</h3>
							<p style="color:rgba(255,255,255,0.78); font-size:0.9rem; max-width:340px; margin:0 auto;">
								Add your Google Maps API key inside <strong>Appearance &rarr; Customize &rarr; Prince Royal Brand &amp; Contacts</strong> to activate live embedded Google Maps.
							</p>
						</div>
					<?php endif; ?>
				</div>
			</div>
		</section>
		<?php
	}
}
