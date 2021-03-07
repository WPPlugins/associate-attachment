<?php
/*
Plugin Name: Associate Attachment
Plugin URI: https://xakuro.com/wordpress/
Description: Associate the media library image with the post.
Author: Xakuro
Author URI: https://xakuro.com/
License: GPLv2
Version: 1.0.2
Text Domain: associate-attachment
Domain Path: /languages/
*/

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'ASSOCIATE_ATTACHMENT_VERSION', '1.0.2' );

class Associate_Attachment {
	public $admin;

	/**
	 * Construction.
	 */
	public function __construct() {
		load_plugin_textdomain( 'associate-attachment' );

		if ( is_admin() ) {
			require_once( plugin_dir_path( __FILE__ ) . 'admin.php' );
			$admin = new Associate_Attachment_Admin( $this );
		}
	}
}

global $associate_attachment;
$associate_attachment = new Associate_Attachment();
