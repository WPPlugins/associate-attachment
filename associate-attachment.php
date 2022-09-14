<?php
/*
Plugin Name: Associate Attachment
Plugin URI: https://xakuro.com/wordpress/
Description: Associate the media library image with the post.
Author: Xakuro
Author URI: https://xakuro.com/
License: GPLv2
Requires at least: 4.9
Requires PHP: 5.6
Version: 1.2.0
Text Domain: associate-attachment
Domain Path: /languages/
*/

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'ASSOCIATE_ATTACHMENT_VERSION', '1.2.0' );

class Associate_Attachment {
	public $admin;

	/**
	 * Construction.
	 *
	 * @since 1.0.0
	 */
	public function __construct() {
		load_plugin_textdomain( 'associate-attachment' );

		if ( is_admin() ) {
			require_once( __DIR__ . '/admin.php' );
			$admin = new Associate_Attachment_Admin( $this );
		}
	}
}

global $associate_attachment;
$associate_attachment = new Associate_Attachment();
