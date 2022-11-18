var AssociateAttachmentTool;

(function($) {
  AssociateAttachmentTool = function(parameters) {
    let
      self = this,
      total_count = parameters.post_ids.length,
      counter = 0,
      successes_counter = 0,
      error_counter = 0,
      abort_flag = false;

    this.sprintf = function() {
      let _arg = $.makeArray(arguments), template = _arg.shift(), i;
      for (i in _arg) {
          template = template.replace("%s", _arg[i]);
      }
      return template;
    };

    this.updateStatus = function(response) {
      counter += response.count;
      successes_counter += (response.count - response.error_count);
      error_counter += response.error_count;

      $("#associate-attachment-bar").progressbar("value", (counter / total_count) * 100);
      $("#associate-attachment-bar-percent").html(Math.round((counter / total_count) * 100) + "%");
      $("#associate-attachment-success-count").html(successes_counter);
      $("#associate-attachment-error-count").html(error_counter);
      for (let message of response.messages) {
        $("#associate-attachment-msg").append("<li>" + message + "</li>");
      }
    };

    this.finalization = function() {
      let msg = '';
      $("#associate-attachment-stop-bottun").hide();
      if (error_counter > 0) {
        msg = this.sprintf(parameters.failure_message, error_counter);
      } else {
        msg = parameters.success_message;
      }
      $("#associate-attachment-message").hide();
      $("#message").html("<p><strong>" + msg + "</strong></p>");
      $("#message").show();
      $("#associate-attachment-back-link").show();
    };

    this.init = function(id) {
      $("#associate-attachment-bar").progressbar();
      $("#associate-attachment-bar-percent").html("0%");

      $("#associate-attachment-stop-bottun").on("click", function(btn) {
        abort_flag = true;
        $('#associate-attachment-stop-bottun').prop("disabled", true);
        $('#associate-attachment-stop-bottun').val(parameters.stop_button_message);
      });
    };

    this.start = function(ids) {
      $.ajax({
        type: "POST",
        url: ajaxurl,
        data: { action: "associate_attachment", nonce: parameters.nonce, ids: ids }
      }).done(function(response) {
        if (response !== Object(response)) {
          response = new Object;
          response.count = 0;
        }
        self.updateStatus(response);
        if (parameters.post_ids.length && !abort_flag) {
          self.start(parameters.post_ids.splice(0, parameters.count_per_step));
        } else {
          self.finalization();
        }
      });
    };
    
    this.init();
    this.start(parameters.post_ids.splice(0, parameters.count_per_step));
  };
} (jQuery));
