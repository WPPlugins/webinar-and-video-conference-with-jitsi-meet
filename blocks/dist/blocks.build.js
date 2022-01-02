/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "./blocks/src/blocks.js");
/******/ })
/************************************************************************/
/******/ ({

/***/ "./blocks/src/blocks.js":
/*!******************************!*\
  !*** ./blocks/src/blocks.js ***!
  \******************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.scss */ "./blocks/src/style.scss");
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_style_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _editor_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./editor.scss */ "./blocks/src/editor.scss");
/* harmony import */ var _editor_scss__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_editor_scss__WEBPACK_IMPORTED_MODULE_1__);
function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

var InspectorControls = wp.editor.InspectorControls;
var registerBlockType = wp.blocks.registerBlockType;
var __ = wp.i18n.__;
var _wp$element = wp.element,
    Component = _wp$element.Component,
    Fragment = _wp$element.Fragment;
var _wp$components = wp.components,
    PanelBody = _wp$components.PanelBody,
    TextControl = _wp$components.TextControl,
    RangeControl = _wp$components.RangeControl,
    CheckboxControl = _wp$components.CheckboxControl;

var blockIcon = function blockIcon() {
  return wp.element.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    id: "Capa_1",
    enableBackground: "new 0 0 512 512",
    height: "512",
    viewBox: "0 0 512 512",
    width: "512"
  }, wp.element.createElement("g", null, wp.element.createElement("path", {
    d: "m296 256c0-22.056-17.944-40-40-40s-40 17.944-40 40 17.944 40 40 40 40-17.944 40-40zm-40 20c-11.028 0-20-8.972-20-20s8.972-20 20-20 20 8.972 20 20-8.972 20-20 20z"
  }), wp.element.createElement("path", {
    d: "m70 476h141c5.522 0 10-4.477 10-10s-4.478-10-10-10h-141c-24.146 0-44.35-17.206-48.995-40.01h469.99c-4.645 22.804-24.849 40.01-48.995 40.01h-141c-5.522 0-10 4.477-10 10s4.478 10 10 10h141c38.598 0 70-31.402 70-70 0-5.523-4.478-10-10-10h-35v-260c0-5.523-4.478-10-10-10h-71v-80c0-3.688-2.03-7.077-5.281-8.817-3.252-1.74-7.199-1.549-10.266.497l-74.453 49.635v-41.315c0-5.523-4.478-10-10-10h-150c-5.522 0-10 4.477-10 10v80h-71c-5.522 0-10 4.477-10 10v260h-35c-5.522 0-10 4.477-10 10 0 38.598 31.402 70 70 70zm236-80h-100v-30c0-27.57 22.43-50 50-50s50 22.43 50 50zm60-331.315v82.63l-61.973-41.315zm-220-8.685h130v100h-130zm-81 90h61v20c0 5.523 4.478 10 10 10h150c5.522 0 10-4.477 10-10v-41.315l74.453 49.635c3.073 2.049 7.019 2.234 10.266.497 3.251-1.74 5.281-5.129 5.281-8.817v-20h61v250h-121v-30c0-38.598-31.402-70-70-70s-70 31.402-70 70v30h-121z"
  }), wp.element.createElement("circle", {
    cx: "256",
    cy: "466",
    r: "10"
  })));
};




var EditBlock = /*#__PURE__*/function (_Component) {
  _inherits(EditBlock, _Component);

  var _super = _createSuper(EditBlock);

  function EditBlock(props) {
    _classCallCheck(this, EditBlock);

    return _super.call(this, props);
  }

  _createClass(EditBlock, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this$props = this.props,
          setAttributes = _this$props.setAttributes,
          _this$props$attribute = _this$props.attributes,
          name = _this$props$attribute.name,
          fromGlobal = _this$props$attribute.fromGlobal;

      var _newName = Math.random().toString(36).substring(2, 15);

      if (!name) {
        setAttributes({
          name: _newName
        });
      }
    }
  }, {
    key: "render",
    value: function render() {
      var _this$props2 = this.props,
          attributes = _this$props2.attributes,
          setAttributes = _this$props2.setAttributes;
      var name = attributes.name,
          fromGlobal = attributes.fromGlobal,
          width = attributes.width,
          height = attributes.height,
          audioMuted = attributes.audioMuted,
          videoMuted = attributes.videoMuted,
          screenSharing = attributes.screenSharing,
          invite = attributes.invite;
      return wp.element.createElement(Fragment, null, wp.element.createElement(InspectorControls, null, wp.element.createElement(PanelBody, {
        title: __('Settings'),
        initialOpen: true
      }, wp.element.createElement(TextControl, {
        label: __('Name'),
        value: name,
        onChange: function onChange(val) {
          return setAttributes({
            name: val
          });
        }
      }), wp.element.createElement(CheckboxControl, {
        label: __('Config from global'),
        checked: fromGlobal,
        onChange: function onChange(val) {
          setAttributes({
            fromGlobal: val
          });

          if (!fromGlobal) {
            setAttributes({
              width: parseInt(jitsi.meeting_width),
              height: parseInt(jitsi.meeting_height),
              audioMuted: parseInt(jitsi.startwithaudiomuted) ? true : false,
              videoMuted: parseInt(jitsi.startwithvideomuted) ? true : false,
              screenSharing: parseInt(jitsi.startscreensharing) ? true : false,
              invite: parseInt(jitsi.invite) ? true : false
            });
          }
        }
      }), !fromGlobal && wp.element.createElement("div", null, wp.element.createElement(RangeControl, {
        label: __('Width'),
        value: width,
        onChange: function onChange(val) {
          return setAttributes({
            width: val
          });
        },
        min: 100,
        max: 2000,
        step: 10
      }), wp.element.createElement(RangeControl, {
        label: __('Height'),
        value: height,
        onChange: function onChange(val) {
          return setAttributes({
            height: val
          });
        },
        min: 100,
        max: 2000,
        step: 10
      }), wp.element.createElement(CheckboxControl, {
        label: __('Start with audio muted'),
        checked: audioMuted,
        onChange: function onChange(val) {
          return setAttributes({
            audioMuted: val
          });
        }
      }), wp.element.createElement(CheckboxControl, {
        label: __('Start with video muted'),
        checked: videoMuted,
        onChange: function onChange(val) {
          return setAttributes({
            videoMuted: val
          });
        }
      }), wp.element.createElement(CheckboxControl, {
        label: __('Start with screen sharing'),
        checked: screenSharing,
        onChange: function onChange(val) {
          return setAttributes({
            screenSharing: val
          });
        }
      }), wp.element.createElement(CheckboxControl, {
        label: __('Enable Inviting'),
        checked: invite,
        onChange: function onChange(val) {
          return setAttributes({
            invite: val
          });
        }
      })))), wp.element.createElement("div", {
        className: "jitsi-wrapper",
        "data-name": name,
        "data-width": width,
        "data-height": height,
        "data-mute": audioMuted,
        "data-videomute": videoMuted,
        "data-screen": screenSharing,
        "data-invite": invite
      }, "https://meet.jit.si/".concat(name)));
    }
  }]);

  return EditBlock;
}(Component);

registerBlockType('jitsi-meet-wp/jitsi-meet', {
  title: __('Jitsi Meet', 'jitsi-meet-wp'),
  icon: blockIcon,
  category: 'embed',
  keywords: [__('jitsi', 'jitsi-meet-wp'), __('meeting', 'jitsi-meet-wp'), __('video', 'jitsi-meet-wp'), __('conference', 'jitsi-meet-wp'), __('zoom', 'jitsi-meet-wp')],
  attributes: {
    name: {
      type: 'string',
      "default": ''
    },
    width: {
      type: 'number',
      "default": 1080
    },
    height: {
      type: 'number',
      "default": 720
    },
    fromGlobal: {
      type: 'boolean',
      "default": false
    },
    audioMuted: {
      type: 'boolean',
      "default": false
    },
    videoMuted: {
      type: 'boolean',
      "default": true
    },
    screenSharing: {
      type: 'boolean',
      "default": false
    },
    invite: {
      type: 'boolean',
      "default": true
    }
  },
  edit: EditBlock,
  save: function save(props) {
    var _props$attributes = props.attributes,
        name = _props$attributes.name,
        width = _props$attributes.width,
        height = _props$attributes.height,
        audioMuted = _props$attributes.audioMuted,
        videoMuted = _props$attributes.videoMuted,
        screenSharing = _props$attributes.screenSharing,
        invite = _props$attributes.invite;
    return wp.element.createElement("div", {
      className: "jitsi-wrapper",
      "data-name": name,
      "data-width": width,
      "data-height": height,
      "data-mute": audioMuted,
      "data-videomute": videoMuted,
      "data-screen": screenSharing,
      "data-invite": invite,
      style: {
        width: "".concat(width, "px")
      }
    });
  }
});

/***/ }),

/***/ "./blocks/src/editor.scss":
/*!********************************!*\
  !*** ./blocks/src/editor.scss ***!
  \********************************/
/*! no static exports found */
/***/ (function(module, exports) {

// removed by extract-text-webpack-plugin

/***/ }),

/***/ "./blocks/src/style.scss":
/*!*******************************!*\
  !*** ./blocks/src/style.scss ***!
  \*******************************/
/*! no static exports found */
/***/ (function(module, exports) {

// removed by extract-text-webpack-plugin

/***/ })

/******/ });
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vYmxvY2tzL3NyYy9ibG9ja3MuanMiLCJ3ZWJwYWNrOi8vLy4vYmxvY2tzL3NyYy9lZGl0b3Iuc2NzcyIsIndlYnBhY2s6Ly8vLi9ibG9ja3Mvc3JjL3N0eWxlLnNjc3MiXSwibmFtZXMiOlsiSW5zcGVjdG9yQ29udHJvbHMiLCJ3cCIsImVkaXRvciIsInJlZ2lzdGVyQmxvY2tUeXBlIiwiYmxvY2tzIiwiX18iLCJpMThuIiwiZWxlbWVudCIsIkNvbXBvbmVudCIsIkZyYWdtZW50IiwiY29tcG9uZW50cyIsIlBhbmVsQm9keSIsIlRleHRDb250cm9sIiwiUmFuZ2VDb250cm9sIiwiQ2hlY2tib3hDb250cm9sIiwiYmxvY2tJY29uIiwiRWRpdEJsb2NrIiwicHJvcHMiLCJzZXRBdHRyaWJ1dGVzIiwiYXR0cmlidXRlcyIsIm5hbWUiLCJmcm9tR2xvYmFsIiwiX25ld05hbWUiLCJNYXRoIiwicmFuZG9tIiwidG9TdHJpbmciLCJzdWJzdHJpbmciLCJ3aWR0aCIsImhlaWdodCIsImF1ZGlvTXV0ZWQiLCJ2aWRlb011dGVkIiwic2NyZWVuU2hhcmluZyIsImludml0ZSIsInZhbCIsInBhcnNlSW50Iiwiaml0c2kiLCJtZWV0aW5nX3dpZHRoIiwibWVldGluZ19oZWlnaHQiLCJzdGFydHdpdGhhdWRpb211dGVkIiwic3RhcnR3aXRodmlkZW9tdXRlZCIsInN0YXJ0c2NyZWVuc2hhcmluZyIsInRpdGxlIiwiaWNvbiIsImNhdGVnb3J5Iiwia2V5d29yZHMiLCJ0eXBlIiwiZWRpdCIsInNhdmUiXSwibWFwcGluZ3MiOiI7UUFBQTtRQUNBOztRQUVBO1FBQ0E7O1FBRUE7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7O1FBRUE7UUFDQTs7UUFFQTtRQUNBOztRQUVBO1FBQ0E7UUFDQTs7O1FBR0E7UUFDQTs7UUFFQTtRQUNBOztRQUVBO1FBQ0E7UUFDQTtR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LFdBQ1U7QUFDSSxlQUFTLEVBQUMsZUFEZDtBQUVJLG1CQUFXWixJQUZmO0FBR0ksb0JBQVlPLEtBSGhCO0FBSUkscUJBQWFDLE1BSmpCO0FBS0ksbUJBQVdDLFVBTGY7QUFNSSx3QkFBZ0JDLFVBTnBCO0FBT0kscUJBQWFDLGFBUGpCO0FBUUkscUJBQWFDLE1BUmpCO0FBU0ksV0FBSyxFQUFFO0FBQ0hMLGFBQUssWUFBS0EsS0FBTDtBQURGO0FBVFgsTUFEVjtBQWVBO0FBekU0QyxDQUE3QixDQUFqQixDOzs7Ozs7Ozs7OztBQ2hJQSx5Qzs7Ozs7Ozs7Ozs7QUNBQSx5QyIsImZpbGUiOiJibG9ja3MuYnVpbGQuanMiLCJzb3VyY2VzQ29udGVudCI6WyIgXHQvLyBUaGUgbW9kdWxlIGNhY2hlXG4gXHR2YXIgaW5zdGFsbGVkTW9kdWxlcyA9IHt9O1xuXG4gXHQvLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuIFx0ZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXG4gXHRcdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuIFx0XHRpZihpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSkge1xuIFx0XHRcdHJldHVybiBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXS5leHBvcnRzO1xuIFx0XHR9XG4gXHRcdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG4gXHRcdHZhciBtb2R1bGUgPSBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSA9IHtcbiBcdFx0XHRpOiBtb2R1bGVJZCxcbiBcdFx0XHRsOiBmYWxzZSxcbiBcdFx0XHRleHBvcnRzOiB7fVxuIFx0XHR9O1xuXG4gXHRcdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuIFx0XHRtb2R1bGVzW21vZHVsZUlkXS5jYWxsKG1vZHVsZS5leHBvcnRzLCBtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuIFx0XHQvLyBGbGFnIHRoZSBtb2R1bGUgYXMgbG9hZGVkXG4gXHRcdG1vZHVsZS5sID0gdHJ1ZTtcblxuIFx0XHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuIFx0XHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG4gXHR9XG5cblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGVzIG9iamVjdCAoX193ZWJwYWNrX21vZHVsZXNfXylcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubSA9IG1vZHVsZXM7XG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlIGNhY2hlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmMgPSBpbnN0YWxsZWRNb2R1bGVzO1xuXG4gXHQvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9uIGZvciBoYXJtb255IGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uZCA9IGZ1bmN0aW9uKGV4cG9ydHMsIG5hbWUsIGdldHRlcikge1xuIFx0XHRpZighX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIG5hbWUpKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIG5hbWUsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBnZXR0ZXIgfSk7XG4gXHRcdH1cbiBcdH07XG5cbiBcdC8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uciA9IGZ1bmN0aW9uKGV4cG9ydHMpIHtcbiBcdFx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG4gXHRcdH1cbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbiBcdH07XG5cbiBcdC8vIGNyZWF0ZSBhIGZha2UgbmFtZXNwYWNlIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDE6IHZhbHVlIGlzIGEgbW9kdWxlIGlkLCByZXF1aXJlIGl0XG4gXHQvLyBtb2RlICYgMjogbWVyZ2UgYWxsIHByb3BlcnRpZXMgb2YgdmFsdWUgaW50byB0aGUgbnNcbiBcdC8vIG1vZGUgJiA0OiByZXR1cm4gdmFsdWUgd2hlbiBhbHJlYWR5IG5zIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDh8MTogYmVoYXZlIGxpa2UgcmVxdWlyZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy50ID0gZnVuY3Rpb24odmFsdWUsIG1vZGUpIHtcbiBcdFx0aWYobW9kZSAmIDEpIHZhbHVlID0gX193ZWJwYWNrX3JlcXVpcmVfXyh2YWx1ZSk7XG4gXHRcdGlmKG1vZGUgJiA4KSByZXR1cm4gdmFsdWU7XG4gXHRcdGlmKChtb2RlICYgNCkgJiYgdHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyAmJiB2YWx1ZSAmJiB2YWx1ZS5fX2VzTW9kdWxlKSByZXR1cm4gdmFsdWU7XG4gXHRcdHZhciBucyA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18ucihucyk7XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShucywgJ2RlZmF1bHQnLCB7IGVudW1lcmFibGU6IHRydWUsIHZhbHVlOiB2YWx1ZSB9KTtcbiBcdFx0aWYobW9kZSAmIDIgJiYgdHlwZW9mIHZhbHVlICE9ICdzdHJpbmcnKSBmb3IodmFyIGtleSBpbiB2YWx1ZSkgX193ZWJwYWNrX3JlcXVpcmVfXy5kKG5zLCBrZXksIGZ1bmN0aW9uKGtleSkgeyByZXR1cm4gdmFsdWVba2V5XTsgfS5iaW5kKG51bGwsIGtleSkpO1xuIFx0XHRyZXR1cm4gbnM7XG4gXHR9O1xuXG4gXHQvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5uID0gZnVuY3Rpb24obW9kdWxlKSB7XG4gXHRcdHZhciBnZXR0ZXIgPSBtb2R1bGUgJiYgbW9kdWxlLl9fZXNNb2R1bGUgP1xuIFx0XHRcdGZ1bmN0aW9uIGdldERlZmF1bHQoKSB7IHJldHVybiBtb2R1bGVbJ2RlZmF1bHQnXTsgfSA6XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0TW9kdWxlRXhwb3J0cygpIHsgcmV0dXJuIG1vZHVsZTsgfTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kKGdldHRlciwgJ2EnLCBnZXR0ZXIpO1xuIFx0XHRyZXR1cm4gZ2V0dGVyO1xuIFx0fTtcblxuIFx0Ly8gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSBmdW5jdGlvbihvYmplY3QsIHByb3BlcnR5KSB7IHJldHVybiBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqZWN0LCBwcm9wZXJ0eSk7IH07XG5cbiBcdC8vIF9fd2VicGFja19wdWJsaWNfcGF0aF9fXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiO1xuXG5cbiBcdC8vIExvYWQgZW50cnkgbW9kdWxlIGFuZCByZXR1cm4gZXhwb3J0c1xuIFx0cmV0dXJuIF9fd2VicGFja19yZXF1aXJlX18oX193ZWJwYWNrX3JlcXVpcmVfXy5zID0gXCIuL2Jsb2Nrcy9zcmMvYmxvY2tzLmpzXCIpO1xuIiwiY29uc3QgeyBJbnNwZWN0b3JDb250cm9scyB9ID0gd3AuZWRpdG9yO1xyXG5jb25zdCB7IHJlZ2lzdGVyQmxvY2tUeXBlIH0gPSB3cC5ibG9ja3M7XHJcbmNvbnN0IHsgX18gfSA9IHdwLmkxOG47XHJcbmNvbnN0IHsgQ29tcG9uZW50LCBGcmFnbWVudCB9ID0gd3AuZWxlbWVudDtcclxuY29uc3QgeyBQYW5lbEJvZHksIFRleHRDb250cm9sLCBSYW5nZUNvbnRyb2wsIENoZWNrYm94Q29udHJvbCB9ID0gd3AuY29tcG9uZW50cztcclxuXHJcbmNvbnN0IGJsb2NrSWNvbiA9ICgpID0+IHtcclxuXHRyZXR1cm4gKFxyXG5cdFx0PHN2ZyB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCIgaWQ9XCJDYXBhXzFcIiBlbmFibGVCYWNrZ3JvdW5kPVwibmV3IDAgMCA1MTIgNTEyXCIgaGVpZ2h0PVwiNTEyXCIgdmlld0JveD1cIjAgMCA1MTIgNTEyXCIgd2lkdGg9XCI1MTJcIj48Zz48cGF0aCBkPVwibTI5NiAyNTZjMC0yMi4wNTYtMTcuOTQ0LTQwLTQwLTQwcy00MCAxNy45NDQtNDAgNDAgMTcuOTQ0IDQwIDQwIDQwIDQwLTE3Ljk0NCA0MC00MHptLTQwIDIwYy0xMS4wMjggMC0yMC04Ljk3Mi0yMC0yMHM4Ljk3Mi0yMCAyMC0yMCAyMCA4Ljk3MiAyMCAyMC04Ljk3MiAyMC0yMCAyMHpcIi8+PHBhdGggZD1cIm03MCA0NzZoMTQxYzUuNTIyIDAgMTAtNC40NzcgMTAtMTBzLTQuNDc4LTEwLTEwLTEwaC0xNDFjLTI0LjE0NiAwLTQ0LjM1LTE3LjIwNi00OC45OTUtNDAuMDFoNDY5Ljk5Yy00LjY0NSAyMi44MDQtMjQuODQ5IDQwLjAxLTQ4Ljk5NSA0MC4wMWgtMTQxYy01LjUyMiAwLTEwIDQuNDc3LTEwIDEwczQuNDc4IDEwIDEwIDEwaDE0MWMzOC41OTggMCA3MC0zMS40MDIgNzAtNzAgMC01LjUyMy00LjQ3OC0xMC0xMC0xMGgtMzV2LTI2MGMwLTUuNTIzLTQuNDc4LTEwLTEwLTEwaC03MXYtODBjMC0zLjY4OC0yLjAzLTcuMDc3LTUuMjgxLTguODE3LTMuMjUyLTEuNzQtNy4xOTktMS41NDktMTAuMjY2LjQ5N2wtNzQuNDUzIDQ5LjYzNXYtNDEuMzE1YzAtNS41MjMtNC40NzgtMTAtMTAtMTBoLTE1MGMtNS41MjIgMC0xMCA0LjQ3Ny0xMCAxMHY4MGgtNzFjLTUuNTIyIDAtMTAgNC40NzctMTAgMTB2MjYwaC0zNWMtNS41MjIgMC0xMCA0LjQ3Ny0xMCAxMCAwIDM4LjU5OCAzMS40MDIgNzAgNzAgNzB6bTIzNi04MGgtMTAwdi0zMGMwLTI3LjU3IDIyLjQzLTUwIDUwLTUwczUwIDIyLjQzIDUwIDUwem02MC0zMzEuMzE1djgyLjYzbC02MS45NzMtNDEuMzE1em0tMjIwLTguNjg1aDEzMHYxMDBoLTEzMHptLTgxIDkwaDYxdjIwYzAgNS41MjMgNC40NzggMTAgMTAgMTBoMTUwYzUuNTIyIDAgMTAtNC40NzcgMTAtMTB2LTQxLjMxNWw3NC40NTMgNDkuNjM1YzMuMDczIDIuMDQ5IDcuMDE5IDIuMjM0IDEwLjI2Ni40OTcgMy4yNTEtMS43NCA1LjI4MS01LjEyOSA1LjI4MS04LjgxN3YtMjBoNjF2MjUwaC0xMjF2LTMwYzAtMzguNTk4LTMxLjQwMi03MC03MC03MHMtNzAgMzEuNDAyLTcwIDcwdjMwaC0xMjF6XCIvPjxjaXJjbGUgY3g9XCIyNTZcIiBjeT1cIjQ2NlwiIHI9XCIxMFwiLz48L2c+PC9zdmc+XHJcblx0KVxyXG59XHJcblxyXG5pbXBvcnQgJy4vc3R5bGUuc2Nzcyc7XHJcbmltcG9ydCAnLi9lZGl0b3Iuc2Nzcyc7XHJcblxyXG5jbGFzcyBFZGl0QmxvY2sgZXh0ZW5kcyBDb21wb25lbnR7XHJcblx0Y29uc3RydWN0b3IocHJvcHMpIHtcclxuXHRcdHN1cGVyKCBwcm9wcyApO1xyXG4gICAgfVxyXG4gICAgXHJcbiAgICBjb21wb25lbnREaWRNb3VudCgpIHtcclxuICAgICAgICBjb25zdCB7IHNldEF0dHJpYnV0ZXMsIGF0dHJpYnV0ZXM6IHsgbmFtZSwgZnJvbUdsb2JhbCB9IH0gPSB0aGlzLnByb3BzO1xyXG4gICAgICAgIGNvbnN0IF9uZXdOYW1lID0gTWF0aC5yYW5kb20oKS50b1N0cmluZygzNikuc3Vic3RyaW5nKDIsIDE1KTtcclxuICAgICAgICBpZiAoIW5hbWUpIHtcclxuICAgICAgICAgICAgc2V0QXR0cmlidXRlcyh7IG5hbWU6IF9uZXdOYW1lIH0pO1xyXG4gICAgICAgIH0gXHJcbiAgICB9XHJcblxyXG5cdHJlbmRlcigpe1xyXG5cdFx0Y29uc3Qge1xyXG5cdFx0XHRhdHRyaWJ1dGVzLFxyXG5cdFx0XHRzZXRBdHRyaWJ1dGVzXHJcbiAgICAgICAgfSA9IHRoaXMucHJvcHM7XHJcbiAgICAgICAgXHJcbiAgICAgICAgY29uc3Qge1xyXG4gICAgICAgICAgICBuYW1lLFxyXG4gICAgICAgICAgICBmcm9tR2xvYmFsLFxyXG4gICAgICAgICAgICB3aWR0aCxcclxuICAgICAgICAgICAgaGVpZ2h0LFxyXG4gICAgICAgICAgICBhdWRpb011dGVkLFxyXG4gICAgICAgICAgICB2aWRlb011dGVkLFxyXG4gICAgICAgICAgICBzY3JlZW5TaGFyaW5nLFxyXG4gICAgICAgICAgICBpbnZpdGVcclxuICAgICAgICB9ID0gYXR0cmlidXRlcztcclxuXHJcblx0XHRyZXR1cm4oXHJcblx0XHRcdDxGcmFnbWVudD5cclxuICAgICAgICAgICAgICAgIDxJbnNwZWN0b3JDb250cm9scz5cclxuICAgICAgICAgICAgICAgICAgICA8UGFuZWxCb2R5IHRpdGxlPXtfXygnU2V0dGluZ3MnKX0gaW5pdGlhbE9wZW49e3RydWV9PlxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8VGV4dENvbnRyb2xcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxhYmVsPXtfXygnTmFtZScpfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9eyBuYW1lIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsgKCB2YWwgKSA9PiBzZXRBdHRyaWJ1dGVzKHtuYW1lOiB2YWx9KSB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDxDaGVja2JveENvbnRyb2xcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxhYmVsPXtfXygnQ29uZmlnIGZyb20gZ2xvYmFsJyl9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXsgZnJvbUdsb2JhbCB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17IHZhbCA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2V0QXR0cmlidXRlcyh7ZnJvbUdsb2JhbDogdmFsfSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYoIWZyb21HbG9iYWwpe1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZXRBdHRyaWJ1dGVzKHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHdpZHRoOiBwYXJzZUludChqaXRzaS5tZWV0aW5nX3dpZHRoKSwgXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBoZWlnaHQ6IHBhcnNlSW50KGppdHNpLm1lZXRpbmdfaGVpZ2h0KSwgXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhdWRpb011dGVkOiBwYXJzZUludChqaXRzaS5zdGFydHdpdGhhdWRpb211dGVkKSA/IHRydWUgOiBmYWxzZSwgXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2aWRlb011dGVkOnBhcnNlSW50KGppdHNpLnN0YXJ0d2l0aHZpZGVvbXV0ZWQpID8gdHJ1ZSA6IGZhbHNlLCBcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNjcmVlblNoYXJpbmc6cGFyc2VJbnQoaml0c2kuc3RhcnRzY3JlZW5zaGFyaW5nKSA/IHRydWUgOiBmYWxzZSwgXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbnZpdGU6IHBhcnNlSW50KGppdHNpLmludml0ZSkgPyB0cnVlIDogZmFsc2VcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSBcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0gfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAvPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICB7IWZyb21HbG9iYWwgJiYgKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8UmFuZ2VDb250cm9sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxhYmVsPXtfXygnV2lkdGgnKX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9eyB3aWR0aCB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsgKCB2YWwgKSA9PiBzZXRBdHRyaWJ1dGVzKHt3aWR0aDogdmFsfSkgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtaW49eyAxMDAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtYXg9eyAyMDAwIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3RlcD17IDEwIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxSYW5nZUNvbnRyb2xcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGFiZWw9e19fKCdIZWlnaHQnKX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9eyBoZWlnaHQgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17ICggdmFsICkgPT4gc2V0QXR0cmlidXRlcyh7aGVpZ2h0OiB2YWx9KSB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1pbj17IDEwMCB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1heD17IDIwMDAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdGVwPXsgMTAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENoZWNrYm94Q29udHJvbFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsYWJlbD17X18oJ1N0YXJ0IHdpdGggYXVkaW8gbXV0ZWQnKX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17IGF1ZGlvTXV0ZWQgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17IHZhbCA9PiBzZXRBdHRyaWJ1dGVzKHthdWRpb011dGVkOiB2YWx9KSB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLz5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Q2hlY2tib3hDb250cm9sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxhYmVsPXtfXygnU3RhcnQgd2l0aCB2aWRlbyBtdXRlZCcpfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXsgdmlkZW9NdXRlZCB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsgdmFsID0+IHNldEF0dHJpYnV0ZXMoe3ZpZGVvTXV0ZWQ6IHZhbH0pIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxDaGVja2JveENvbnRyb2xcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGFiZWw9e19fKCdTdGFydCB3aXRoIHNjcmVlbiBzaGFyaW5nJyl9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9eyBzY3JlZW5TaGFyaW5nIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyB2YWwgPT4gc2V0QXR0cmlidXRlcyh7c2NyZWVuU2hhcmluZzogdmFsfSkgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENoZWNrYm94Q29udHJvbFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsYWJlbD17X18oJ0VuYWJsZSBJbnZpdGluZycpfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXsgaW52aXRlIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyB2YWwgPT4gc2V0QXR0cmlidXRlcyh7aW52aXRlOiB2YWx9KSB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLz5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgICAgICAgICApfVxyXG4gICAgICAgICAgICAgICAgICAgIDwvUGFuZWxCb2R5PiAgICAgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgICA8L0luc3BlY3RvckNvbnRyb2xzPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBcclxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJqaXRzaS13cmFwcGVyXCIgXHJcbiAgICAgICAgICAgICAgICAgICAgZGF0YS1uYW1lPXtuYW1lfSBcclxuICAgICAgICAgICAgICAgICAgICBkYXRhLXdpZHRoPXt3aWR0aH0gXHJcbiAgICAgICAgICAgICAgICAgICAgZGF0YS1oZWlnaHQ9e2hlaWdodH1cclxuICAgICAgICAgICAgICAgICAgICBkYXRhLW11dGU9e2F1ZGlvTXV0ZWR9XHJcbiAgICAgICAgICAgICAgICAgICAgZGF0YS12aWRlb211dGU9e3ZpZGVvTXV0ZWR9XHJcbiAgICAgICAgICAgICAgICAgICAgZGF0YS1zY3JlZW49e3NjcmVlblNoYXJpbmd9XHJcbiAgICAgICAgICAgICAgICAgICAgZGF0YS1pbnZpdGU9e2ludml0ZX1cclxuICAgICAgICAgICAgICAgID57YGh0dHBzOi8vbWVldC5qaXQuc2kvJHtuYW1lfWB9PC9kaXY+XHJcblx0XHRcdDwvRnJhZ21lbnQ+XHJcblx0XHQpO1xyXG5cdH1cclxufVxyXG5cclxucmVnaXN0ZXJCbG9ja1R5cGUoJ2ppdHNpLW1lZXQtd3Avaml0c2ktbWVldCcsIHtcclxuICB0aXRsZTogX18oJ0ppdHNpIE1lZXQnLCAnaml0c2ktbWVldC13cCcpLFxyXG4gIGljb246IGJsb2NrSWNvbixcclxuICBjYXRlZ29yeTogJ2VtYmVkJyxcclxuICBrZXl3b3JkczogW1xyXG4gICAgX18oICdqaXRzaScsICdqaXRzaS1tZWV0LXdwJyApLFxyXG4gICAgX18oICdtZWV0aW5nJywgJ2ppdHNpLW1lZXQtd3AnICksXHJcbiAgICBfXyggJ3ZpZGVvJywgJ2ppdHNpLW1lZXQtd3AnICksXHJcbiAgICBfXyggJ2NvbmZlcmVuY2UnLCAnaml0c2ktbWVldC13cCcgKSxcclxuICAgIF9fKCAnem9vbScsICdqaXRzaS1tZWV0LXdwJyApXHJcbiAgXSxcclxuICBhdHRyaWJ1dGVzOiB7XHJcbiAgICBuYW1lOiB7XHJcbiAgICAgICAgdHlwZTogJ3N0cmluZycsXHJcbiAgICAgICAgZGVmYXVsdDogJydcclxuICAgIH0sXHJcbiAgICB3aWR0aDoge1xyXG4gICAgICAgIHR5cGU6ICdudW1iZXInLFxyXG4gICAgICAgIGRlZmF1bHQ6IDEwODBcclxuICAgIH0sXHJcbiAgICBoZWlnaHQ6IHtcclxuICAgICAgICB0eXBlOiAnbnVtYmVyJyxcclxuICAgICAgICBkZWZhdWx0OiA3MjBcclxuICAgIH0sXHJcbiAgICBmcm9tR2xvYmFsOiB7XHJcbiAgICAgICAgdHlwZTogJ2Jvb2xlYW4nLFxyXG4gICAgICAgIGRlZmF1bHQ6IGZhbHNlXHJcbiAgICB9LFxyXG4gICAgYXVkaW9NdXRlZDoge1xyXG4gICAgICAgIHR5cGU6ICdib29sZWFuJyxcclxuICAgICAgICBkZWZhdWx0OiBmYWxzZVxyXG4gICAgfSxcclxuICAgIHZpZGVvTXV0ZWQ6IHtcclxuICAgICAgICB0eXBlOiAnYm9vbGVhbicsXHJcbiAgICAgICAgZGVmYXVsdDogdHJ1ZVxyXG4gICAgfSxcclxuICAgIHNjcmVlblNoYXJpbmc6IHtcclxuICAgICAgICB0eXBlOiAnYm9vbGVhbicsXHJcbiAgICAgICAgZGVmYXVsdDogZmFsc2VcclxuICAgIH0sXHJcbiAgICBpbnZpdGU6IHtcclxuICAgICAgICB0eXBlOiAnYm9vbGVhbicsXHJcbiAgICAgICAgZGVmYXVsdDogdHJ1ZVxyXG4gICAgfVxyXG4gIH0sXHJcbiAgZWRpdDogRWRpdEJsb2NrLFxyXG4gIHNhdmU6IGZ1bmN0aW9uKCBwcm9wcyApIHtcclxuXHJcblx0XHRjb25zdCB7XHJcbiAgICAgICAgICAgIG5hbWUsXHJcbiAgICAgICAgICAgIHdpZHRoLFxyXG4gICAgICAgICAgICBoZWlnaHQsXHJcbiAgICAgICAgICAgIGF1ZGlvTXV0ZWQsXHJcbiAgICAgICAgICAgIHZpZGVvTXV0ZWQsXHJcbiAgICAgICAgICAgIHNjcmVlblNoYXJpbmcsXHJcbiAgICAgICAgICAgIGludml0ZVxyXG5cdFx0fSA9IHByb3BzLmF0dHJpYnV0ZXM7XHJcblxyXG5cdFx0cmV0dXJuIChcclxuICAgICAgICAgICAgPGRpdiBcclxuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImppdHNpLXdyYXBwZXJcIiBcclxuICAgICAgICAgICAgICAgIGRhdGEtbmFtZT17bmFtZX0gXHJcbiAgICAgICAgICAgICAgICBkYXRhLXdpZHRoPXt3aWR0aH0gXHJcbiAgICAgICAgICAgICAgICBkYXRhLWhlaWdodD17aGVpZ2h0fVxyXG4gICAgICAgICAgICAgICAgZGF0YS1tdXRlPXthdWRpb011dGVkfVxyXG4gICAgICAgICAgICAgICAgZGF0YS12aWRlb211dGU9e3ZpZGVvTXV0ZWR9XHJcbiAgICAgICAgICAgICAgICBkYXRhLXNjcmVlbj17c2NyZWVuU2hhcmluZ31cclxuICAgICAgICAgICAgICAgIGRhdGEtaW52aXRlPXtpbnZpdGV9XHJcbiAgICAgICAgICAgICAgICBzdHlsZT17e1xyXG4gICAgICAgICAgICAgICAgICAgIHdpZHRoOiBgJHt3aWR0aH1weGBcclxuICAgICAgICAgICAgICAgIH19XHJcbiAgICAgICAgICAgICAgICA+PC9kaXY+XHJcblx0XHQpO1xyXG5cdH1cclxufSk7XHJcbiIsIi8vIHJlbW92ZWQgYnkgZXh0cmFjdC10ZXh0LXdlYnBhY2stcGx1Z2luIiwiLy8gcmVtb3ZlZCBieSBleHRyYWN0LXRleHQtd2VicGFjay1wbHVnaW4iXSwic291cmNlUm9vdCI6IiJ9