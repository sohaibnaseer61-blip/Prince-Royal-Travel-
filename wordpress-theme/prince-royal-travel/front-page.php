<?php
/**
 * Front Page Template (Compatible with Elementor Canvas & Standard WordPress Pages)
 *
 * @package Prince_Royal_Travel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();
?>
<main id="pr-main" class="pr-main">
	<?php
	if ( have_posts() ) :
		while ( have_posts() ) :
			the_post();
			the_content();
		endwhile;
	endif;
	?>
</main>
<?php
get_footer();
