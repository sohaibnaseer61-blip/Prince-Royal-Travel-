<?php
/**
 * Fallback Index Template
 *
 * @package Prince_Royal_Travel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();
?>
<main id="pr-main" class="pr-main pr-container" style="padding: 4rem 1.25rem;">
	<?php
	if ( have_posts() ) :
		while ( have_posts() ) :
			the_post();
			?>
			<article <?php post_class(); ?>>
				<h1><?php the_title(); ?></h1>
				<div><?php the_content(); ?></div>
			</article>
			<?php
		endwhile;
	else :
		echo '<p>' . esc_html__( 'Content will appear once pages are published.', 'prince-royal-travel' ) . '</p>';
	endif;
	?>
</main>
<?php
get_footer();
