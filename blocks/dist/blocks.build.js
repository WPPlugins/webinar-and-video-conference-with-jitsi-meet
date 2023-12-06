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
function _typeof(obj) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj) { return typeof obj; } : function (obj) { return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }, _typeof(obj); }

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); enumerableOnly && (symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; })), keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = null != arguments[i] ? arguments[i] : {}; i % 2 ? ownKeys(Object(source), !0).forEach(function (key) { _defineProperty(target, key, source[key]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } return target; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); Object.defineProperty(subClass, "prototype", { writable: false }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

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
    height: "40",
    viewBox: "0 0 49 28",
    fill: "none"
  }, wp.element.createElement("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M34.4757 22.0614V17.2941L43.0323 23.4061C43.5361 23.7659 44.1987 23.814 44.7491 23.5307C45.2996 23.2474 45.6455 22.6803 45.6455 22.0612V5.53492C45.6455 4.91587 45.2996 4.34873 44.7491 4.06545C44.1987 3.78219 43.5361 3.8303 43.0323 4.19012L34.4757 10.3021V5.53504C34.4757 2.61741 31.8784 0.577148 29.0998 0.577148H8.62239C5.84387 0.577148 3.24658 2.61741 3.24658 5.53504V22.0614C3.24658 24.979 5.84387 27.0193 8.62239 27.0193H29.0998C31.8784 27.0193 34.4757 24.979 34.4757 22.0614ZM20.3316 18.1759C17.8232 16.8906 15.7668 14.8431 14.4904 12.3347L16.4404 10.3847C16.6886 10.1365 16.7596 9.79081 16.6621 9.48059C16.3341 8.48784 16.1568 7.42421 16.1568 6.31627C16.1568 5.82876 15.758 5.4299 15.2704 5.4299H12.1681C11.6807 5.4299 11.2818 5.82876 11.2818 6.31627C11.2818 14.6393 18.027 21.3845 26.35 21.3845C26.8375 21.3845 27.2364 20.9856 27.2364 20.4981V17.4047C27.2364 16.9172 26.8375 16.5183 26.35 16.5183C25.2509 16.5183 24.1784 16.341 23.1857 16.0131C22.8755 15.9068 22.5209 15.9865 22.2816 16.2258L20.3316 18.1759ZM25.8625 5.42103L26.4918 6.04149L20.8989 11.6345H24.5773V12.5209H19.2591V7.20264H20.1455V11.0051L25.8625 5.42103Z",
    fill: "#407BFF"
  }));
};




var Popup = /*#__PURE__*/function (_Component) {
  _inherits(Popup, _Component);

  var _super = _createSuper(Popup);

  function Popup(props) {
    var _this;

    _classCallCheck(this, Popup);

    _this = _super.call(this, props);

    _defineProperty(_assertThisInitialized(_this), "handleMouseOver", function () {
      _this.setState({
        isHovered: true
      });
    });

    _defineProperty(_assertThisInitialized(_this), "handleMouseOut", function () {
      _this.setState({
        isHovered: false
      });
    });

    _this.state = {
      isHovered: false
    };
    return _this;
  }

  _createClass(Popup, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this2 = this;

      // Automatically hide the popup after 3 seconds
      setTimeout(function () {
        _this2.props.onClose();
      }, 5000);
    }
  }, {
    key: "render",
    value: function render() {
      var isHovered = this.state.isHovered;
      return wp.element.createElement("div", {
        className: "popup",
        style: popupStyle
      }, "Get the the ", wp.element.createElement("strong", null, "Jitsi Meet Pro"), " to edit your meeting name. ", wp.element.createElement("a", {
        className: "upgrade-now",
        style: _objectSpread(_objectSpread({}, proBtnStyle), {}, {
          color: isHovered ? 'rgb(68 39 19)' : proBtnStyle.color
        }),
        target: "_blank",
        href: "https://go.wppool.dev/Gv5",
        onMouseOver: this.handleMouseOver,
        onMouseOut: this.handleMouseOut
      }, "Upgrade to Pro"));
    }
  }]);

  return Popup;
}(Component); // Define the styling for the popup


var popupStyle = {
  backgroundColor: '#cc3300',
  borderRadius: '5px',
  top: '10px',
  right: '10px',
  padding: '10px',
  color: 'white',
  textAlign: 'center',
  marginTop: '10px',
  boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)'
};
var proBtnStyle = {
  color: '#1e1e1e',
  fontWeight: 'bold',
  textDecoration: 'none'
};

var EditBlock = /*#__PURE__*/function (_Component2) {
  _inherits(EditBlock, _Component2);

  var _super2 = _createSuper(EditBlock);

  function EditBlock(props) {
    var _this3;

    _classCallCheck(this, EditBlock);

    _this3 = _super2.call(this, props);
    _this3.state = {
      showPopup: false
    };
    return _this3;
  }

  _createClass(EditBlock, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this$props = this.props,
          setAttributes = _this$props.setAttributes,
          _this$props$attribute = _this$props.attributes,
          name = _this$props$attribute.name,
          fromGlobal = _this$props$attribute.fromGlobal;
      var _newName = 'Sample meeting';

      if (!name) {
        setAttributes({
          name: _newName
        });
      }
    }
  }, {
    key: "render",
    value: function render() {
      var _this4 = this;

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
          invite = attributes.invite; // Destructure showPopup from this.state

      var showPopup = this.state.showPopup;
      return wp.element.createElement(Fragment, null, wp.element.createElement(InspectorControls, null, wp.element.createElement(PanelBody, {
        title: __('Settings'),
        initialOpen: true
      }, wp.element.createElement(TextControl, {
        label: __('Name'),
        value: name,
        readOnly: true,
        onClick: function onClick() {
          return _this4.setState({
            showPopup: true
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
      }, "".concat(name)), showPopup && wp.element.createElement(Popup, {
        onClose: function onClose() {
          return _this4.setState({
            showPopup: false
          });
        }
      }));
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vYmxvY2tzL3NyYy9ibG9ja3MuanMiLCJ3ZWJwYWNrOi8vLy4vYmxvY2tzL3NyYy9lZGl0b3Iuc2NzcyIsIndlYnBhY2s6Ly8vLi9ibG9ja3Mvc3JjL3N0eWxlLnNjc3MiXSwibmFtZXMiOlsiSW5zcGVjdG9yQ29udHJvbHMiLCJ3cCIsImVkaXRvciIsInJlZ2lzdGVyQmxvY2tUeXBlIiwiYmxvY2tzIiwiX18iLCJpMThuIiwiZWxlbWVudCIsIkNvbXBvbmVudCIsIkZyYWdtZW50IiwiY29tcG9uZW50cyIsIlBhbmVsQm9keSIsIlRleHRDb250cm9sIiwiUmFuZ2VDb250cm9sIiwiQ2hlY2tib3hDb250cm9sIiwiYmxvY2tJY29uIiwiUG9wdXAiLCJwcm9wcyIsInNldFN0YXRlIiwiaXNIb3ZlcmVkIiwic3RhdGUiLCJzZXRUaW1lb3V0Iiwib25DbG9zZSIsInBvcHVwU3R5bGUiLCJwcm9CdG5TdHlsZSIsImNvbG9yIiwiaGFuZGxlTW91c2VPdmVyIiwiaGFuZGxlTW91c2VPdXQiLCJiYWNrZ3JvdW5kQ29sb3IiLCJib3JkZXJSYWRpdXMiLCJ0b3AiLCJyaWdodCIsInBhZGRpbmciLCJ0ZXh0QWxpZ24iLCJtYXJnaW5Ub3AiLCJib3hTaGFkb3ciLCJmb250V2VpZ2h0IiwidGV4dERlY29yYXRpb24iLCJFZGl0QmxvY2siLCJzaG93UG9wdXAiLCJzZXRBdHRyaWJ1dGVzIiwiYXR0cmlidXRlcyIsIm5hbWUiLCJmcm9tR2xvYmFsIiwiX25ld05hbWUiLCJ3aWR0aCIsImhlaWdodCIsImF1ZGlvTXV0ZWQiLCJ2aWRlb011dGVkIiwic2NyZWVuU2hhcmluZyIsImludml0ZSIsInZhbCIsInBhcnNlSW50Iiwiaml0c2kiLCJtZWV0aW5nX3dpZHRoIiwibWVldGluZ19oZWlnaHQiLCJzdGFydHdpdGhhdWRpb211dGVkIiwic3RhcnR3aXRodmlkZW9tdXRlZCIsInN0YXJ0c2NyZWVuc2hhcmluZyIsInRpdGxlIiwiaWNvbiIsImNhdGVnb3J5Iiwia2V5d29yZHMiLCJ0eXBlIiwiZWRpdCIsInNhdmUiXSwibWFwcGluZ3MiOiI7UUFBQTtRQUNBOztRQUVBO1FBQ0E7O1FBRUE7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7O1FBRUE7UUFDQTs7UUFFQTtRQUNBOztRQUVBO1FBQ0E7UUFDQTs7O1FBR0E7UUFDQTs7UUFFQTtRQUNBOztRQUVBO1FBQ0E7UUFDQTtRQUNBLDBDQUEwQyxnQ0FBZ0M7UUFDMUU7UUFDQTs7UUFFQTtRQUNBO1FBQ0E7UUFDQSx3REFBd0Qsa0JBQWtCO1FBQzFFO1FBQ0EsaURBQWlELGNBQWM7UUFDL0Q7O1FBRUE7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBLHlDQUF5QyxpQ0FBaUM7UUFDMUUsZ0hBQWdILG1CQUFtQixFQUFFO1FBQ3JJO1FBQ0E7O1FBRUE7UUFDQTtRQUNBO1FBQ0EsMkJBQTJCLDBCQUEwQixFQUFFO1FBQ3ZELGlDQUFpQyxlQUFlO1FBQ2hEO1FBQ0E7UUFDQTs7UUFFQTtRQUNBLHNEQUFzRCwrREFBK0Q7O1FBRXJIO1FBQ0E7OztRQUdBO1FBQ0E7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNsRkEsSUFBUUEsaUJBQVIsR0FBOEJDLEVBQUUsQ0FBQ0MsTUFBakMsQ0FBUUYsaUJBQVI7QUFDQSxJQUFRRyxpQkFBUixHQUE4QkYsRUFBRSxDQUFDRyxNQUFqQyxDQUFRRCxpQkFBUjtBQUNBLElBQVFFLEVBQVIsR0FBZUosRUFBRSxDQUFDSyxJQUFsQixDQUFRRCxFQUFSO0FBQ0Esa0JBQWdDSixFQUFFLENBQUNNLE9BQW5DO0FBQUEsSUFBUUMsU0FBUixlQUFRQSxTQUFSO0FBQUEsSUFBbUJDLFFBQW5CLGVBQW1CQSxRQUFuQjtBQUNBLHFCQUFrRVIsRUFBRSxDQUFDUyxVQUFyRTtBQUFBLElBQVFDLFNBQVIsa0JBQVFBLFNBQVI7QUFBQSxJQUFtQkMsV0FBbkIsa0JBQW1CQSxXQUFuQjtBQUFBLElBQWdDQyxZQUFoQyxrQkFBZ0NBLFlBQWhDO0FBQUEsSUFBOENDLGVBQTlDLGtCQUE4Q0EsZUFBOUM7O0FBRUEsSUFBTUMsU0FBUyxHQUFHLFNBQVpBLFNBQVksR0FBTTtFQUN0QixPQUNFO0lBQ0UsS0FBSyxFQUFDLDRCQURSO0lBRUUsTUFBTSxFQUFDLElBRlQ7SUFHRSxPQUFPLEVBQUMsV0FIVjtJQUlFLElBQUksRUFBQztFQUpQLEdBTUU7SUFDRSxhQUFVLFNBRFo7SUFFRSxhQUFVLFNBRlo7SUFHRSxDQUFDLEVBQUMsMG1DQUhKO0lBSUUsSUFBSSxFQUFDO0VBSlAsRUFORixDQURGO0FBZUQsQ0FoQkQ7O0FBa0JBO0FBQ0E7O0lBRU1DLEs7Ozs7O0VBQ0osZUFBWUMsS0FBWixFQUFtQjtJQUFBOztJQUFBOztJQUNqQiwwQkFBTUEsS0FBTjs7SUFEaUIsa0VBY0QsWUFBTTtNQUN0QixNQUFLQyxRQUFMLENBQWM7UUFBRUMsU0FBUyxFQUFFO01BQWIsQ0FBZDtJQUNELENBaEJrQjs7SUFBQSxpRUFrQkYsWUFBTTtNQUNyQixNQUFLRCxRQUFMLENBQWM7UUFBRUMsU0FBUyxFQUFFO01BQWIsQ0FBZDtJQUNELENBcEJrQjs7SUFFakIsTUFBS0MsS0FBTCxHQUFhO01BQ1hELFNBQVMsRUFBRTtJQURBLENBQWI7SUFGaUI7RUFLbEI7Ozs7V0FFRCw2QkFBb0I7TUFBQTs7TUFDbEI7TUFDQUUsVUFBVSxDQUFDLFlBQU07UUFDZixNQUFJLENBQUNKLEtBQUwsQ0FBV0ssT0FBWDtNQUNELENBRlMsRUFFUCxJQUZPLENBQVY7SUFHRDs7O1dBVUQsa0JBQVM7TUFDUCxJQUFRSCxTQUFSLEdBQXNCLEtBQUtDLEtBQTNCLENBQVFELFNBQVI7TUFDQSxPQUNFO1FBQUssU0FBUyxFQUFDLE9BQWY7UUFBdUIsS0FBSyxFQUFFSTtNQUE5QixtQkFDYSwwREFEYixrQ0FDd0U7UUFDdEUsU0FBUyxFQUFDLGFBRDREO1FBRXRFLEtBQUssa0NBQU9DLFdBQVA7VUFBb0JDLEtBQUssRUFBRU4sU0FBUyxHQUFHLGVBQUgsR0FBcUJLLFdBQVcsQ0FBQ0M7UUFBckUsRUFGaUU7UUFHdEUsTUFBTSxFQUFDLFFBSCtEO1FBSXRFLElBQUksRUFBQywyQkFKaUU7UUFLdEUsV0FBVyxFQUFFLEtBQUtDLGVBTG9EO1FBTXRFLFVBQVUsRUFBRSxLQUFLQztNQU5xRCxvQkFEeEUsQ0FERjtJQVlEOzs7O0VBckNpQm5CLFMsR0F3Q3BCOzs7QUFDQSxJQUFNZSxVQUFVLEdBQUc7RUFDakJLLGVBQWUsRUFBRSxTQURBO0VBRWpCQyxZQUFZLEVBQUUsS0FGRztFQUdqQkMsR0FBRyxFQUFFLE1BSFk7RUFJakJDLEtBQUssRUFBRSxNQUpVO0VBS2pCQyxPQUFPLEVBQUUsTUFMUTtFQU1qQlAsS0FBSyxFQUFFLE9BTlU7RUFPakJRLFNBQVMsRUFBRSxRQVBNO0VBUWpCQyxTQUFTLEVBQUUsTUFSTTtFQVNqQkMsU0FBUyxFQUFFO0FBVE0sQ0FBbkI7QUFZQSxJQUFNWCxXQUFXLEdBQUc7RUFDbEJDLEtBQUssRUFBRSxTQURXO0VBRWxCVyxVQUFVLEVBQUUsTUFGTTtFQUdsQkMsY0FBYyxFQUFFO0FBSEUsQ0FBcEI7O0lBT01DLFM7Ozs7O0VBQ0osbUJBQVlyQixLQUFaLEVBQW1CO0lBQUE7O0lBQUE7O0lBQ2pCLDRCQUFNQSxLQUFOO0lBQ0EsT0FBS0csS0FBTCxHQUFhO01BQ1htQixTQUFTLEVBQUU7SUFEQSxDQUFiO0lBRmlCO0VBS2xCOzs7O1dBRUQsNkJBQW9CO01BQ2xCLGtCQUdJLEtBQUt0QixLQUhUO01BQUEsSUFDRXVCLGFBREYsZUFDRUEsYUFERjtNQUFBLHdDQUVFQyxVQUZGO01BQUEsSUFFZ0JDLElBRmhCLHlCQUVnQkEsSUFGaEI7TUFBQSxJQUVzQkMsVUFGdEIseUJBRXNCQSxVQUZ0QjtNQUlBLElBQU1DLFFBQVEsR0FBRyxnQkFBakI7O01BQ0EsSUFBSSxDQUFDRixJQUFMLEVBQVc7UUFDVEYsYUFBYSxDQUFDO1VBQUVFLElBQUksRUFBRUU7UUFBUixDQUFELENBQWI7TUFDRDtJQUNGOzs7V0FFRCxrQkFBUztNQUFBOztNQUNQLG1CQUFzQyxLQUFLM0IsS0FBM0M7TUFBQSxJQUFRd0IsVUFBUixnQkFBUUEsVUFBUjtNQUFBLElBQW9CRCxhQUFwQixnQkFBb0JBLGFBQXBCO01BRUEsSUFDRUUsSUFERixHQVNJRCxVQVRKLENBQ0VDLElBREY7TUFBQSxJQUVFQyxVQUZGLEdBU0lGLFVBVEosQ0FFRUUsVUFGRjtNQUFBLElBR0VFLEtBSEYsR0FTSUosVUFUSixDQUdFSSxLQUhGO01BQUEsSUFJRUMsTUFKRixHQVNJTCxVQVRKLENBSUVLLE1BSkY7TUFBQSxJQUtFQyxVQUxGLEdBU0lOLFVBVEosQ0FLRU0sVUFMRjtNQUFBLElBTUVDLFVBTkYsR0FTSVAsVUFUSixDQU1FTyxVQU5GO01BQUEsSUFPRUMsYUFQRixHQVNJUixVQVRKLENBT0VRLGFBUEY7TUFBQSxJQVFFQyxNQVJGLEdBU0lULFVBVEosQ0FRRVMsTUFSRixDQUhPLENBY1A7O01BQ0EsSUFBUVgsU0FBUixHQUFzQixLQUFLbkIsS0FBM0IsQ0FBUW1CLFNBQVI7TUFFQSxPQUNFLHlCQUFDLFFBQUQsUUFDRSx5QkFBQyxpQkFBRCxRQUNFLHlCQUFDLFNBQUQ7UUFBVyxLQUFLLEVBQUVsQyxFQUFFLENBQUMsVUFBRCxDQUFwQjtRQUFrQyxXQUFXLEVBQUU7TUFBL0MsR0FDRSx5QkFBQyxXQUFEO1FBQ0UsS0FBSyxFQUFFQSxFQUFFLENBQUMsTUFBRCxDQURYO1FBRUUsS0FBSyxFQUFFcUMsSUFGVDtRQUdFLFFBQVEsRUFBRSxJQUhaO1FBSUUsT0FBTyxFQUFFO1VBQUEsT0FBTSxNQUFJLENBQUN4QixRQUFMLENBQWM7WUFBRXFCLFNBQVMsRUFBRTtVQUFiLENBQWQsQ0FBTjtRQUFBO01BSlgsRUFERixFQU9FLHlCQUFDLGVBQUQ7UUFDRSxLQUFLLEVBQUVsQyxFQUFFLENBQUMsb0JBQUQsQ0FEWDtRQUVFLE9BQU8sRUFBRXNDLFVBRlg7UUFHRSxRQUFRLEVBQUUsa0JBQUNRLEdBQUQsRUFBUztVQUNqQlgsYUFBYSxDQUFDO1lBQUVHLFVBQVUsRUFBRVE7VUFBZCxDQUFELENBQWI7O1VBQ0EsSUFBSSxDQUFDUixVQUFMLEVBQWlCO1lBQ2ZILGFBQWEsQ0FBQztjQUNaSyxLQUFLLEVBQUVPLFFBQVEsQ0FBQ0MsS0FBSyxDQUFDQyxhQUFQLENBREg7Y0FFWlIsTUFBTSxFQUFFTSxRQUFRLENBQUNDLEtBQUssQ0FBQ0UsY0FBUCxDQUZKO2NBR1pSLFVBQVUsRUFBRUssUUFBUSxDQUFDQyxLQUFLLENBQUNHLG1CQUFQLENBQVIsR0FDUixJQURRLEdBRVIsS0FMUTtjQU1aUixVQUFVLEVBQUVJLFFBQVEsQ0FBQ0MsS0FBSyxDQUFDSSxtQkFBUCxDQUFSLEdBQ1IsSUFEUSxHQUVSLEtBUlE7Y0FTWlIsYUFBYSxFQUFFRyxRQUFRLENBQUNDLEtBQUssQ0FBQ0ssa0JBQVAsQ0FBUixHQUNYLElBRFcsR0FFWCxLQVhRO2NBWVpSLE1BQU0sRUFBRUUsUUFBUSxDQUFDQyxLQUFLLENBQUNILE1BQVAsQ0FBUixHQUF5QixJQUF6QixHQUFnQztZQVo1QixDQUFELENBQWI7VUFjRDtRQUNGO01BckJILEVBUEYsRUE4QkcsQ0FBQ1AsVUFBRCxJQUNDLHNDQUNFLHlCQUFDLFlBQUQ7UUFDRSxLQUFLLEVBQUV0QyxFQUFFLENBQUMsT0FBRCxDQURYO1FBRUUsS0FBSyxFQUFFd0MsS0FGVDtRQUdFLFFBQVEsRUFBRSxrQkFBQ00sR0FBRDtVQUFBLE9BQVNYLGFBQWEsQ0FBQztZQUFFSyxLQUFLLEVBQUVNO1VBQVQsQ0FBRCxDQUF0QjtRQUFBLENBSFo7UUFJRSxHQUFHLEVBQUUsR0FKUDtRQUtFLEdBQUcsRUFBRSxJQUxQO1FBTUUsSUFBSSxFQUFFO01BTlIsRUFERixFQVNFLHlCQUFDLFlBQUQ7UUFDRSxLQUFLLEVBQUU5QyxFQUFFLENBQUMsUUFBRCxDQURYO1FBRUUsS0FBSyxFQUFFeUMsTUFGVDtRQUdFLFFBQVEsRUFBRSxrQkFBQ0ssR0FBRDtVQUFBLE9BQVNYLGFBQWEsQ0FBQztZQUFFTSxNQUFNLEVBQUVLO1VBQVYsQ0FBRCxDQUF0QjtRQUFBLENBSFo7UUFJRSxHQUFHLEVBQUUsR0FKUDtRQUtFLEdBQUcsRUFBRSxJQUxQO1FBTUUsSUFBSSxFQUFFO01BTlIsRUFURixFQWlCRSx5QkFBQyxlQUFEO1FBQ0UsS0FBSyxFQUFFOUMsRUFBRSxDQUFDLHdCQUFELENBRFg7UUFFRSxPQUFPLEVBQUUwQyxVQUZYO1FBR0UsUUFBUSxFQUFFLGtCQUFDSSxHQUFEO1VBQUEsT0FBU1gsYUFBYSxDQUFDO1lBQUVPLFVBQVUsRUFBRUk7VUFBZCxDQUFELENBQXRCO1FBQUE7TUFIWixFQWpCRixFQXNCRSx5QkFBQyxlQUFEO1FBQ0UsS0FBSyxFQUFFOUMsRUFBRSxDQUFDLHdCQUFELENBRFg7UUFFRSxPQUFPLEVBQUUyQyxVQUZYO1FBR0UsUUFBUSxFQUFFLGtCQUFDRyxHQUFEO1VBQUEsT0FBU1gsYUFBYSxDQUFDO1lBQUVRLFVBQVUsRUFBRUc7VUFBZCxDQUFELENBQXRCO1FBQUE7TUFIWixFQXRCRixFQTJCRSx5QkFBQyxlQUFEO1FBQ0UsS0FBSyxFQUFFOUMsRUFBRSxDQUFDLDJCQUFELENBRFg7UUFFRSxPQUFPLEVBQUU0QyxhQUZYO1FBR0UsUUFBUSxFQUFFLGtCQUFDRSxHQUFEO1VBQUEsT0FBU1gsYUFBYSxDQUFDO1lBQUVTLGFBQWEsRUFBRUU7VUFBakIsQ0FBRCxDQUF0QjtRQUFBO01BSFosRUEzQkYsRUFnQ0UseUJBQUMsZUFBRDtRQUNFLEtBQUssRUFBRTlDLEVBQUUsQ0FBQyxpQkFBRCxDQURYO1FBRUUsT0FBTyxFQUFFNkMsTUFGWDtRQUdFLFFBQVEsRUFBRSxrQkFBQ0MsR0FBRDtVQUFBLE9BQVNYLGFBQWEsQ0FBQztZQUFFVSxNQUFNLEVBQUVDO1VBQVYsQ0FBRCxDQUF0QjtRQUFBO01BSFosRUFoQ0YsQ0EvQkosQ0FERixDQURGLEVBMEVFO1FBQ0UsU0FBUyxFQUFDLGVBRFo7UUFFRSxhQUFXVCxJQUZiO1FBR0UsY0FBWUcsS0FIZDtRQUlFLGVBQWFDLE1BSmY7UUFLRSxhQUFXQyxVQUxiO1FBTUUsa0JBQWdCQyxVQU5sQjtRQU9FLGVBQWFDLGFBUGY7UUFRRSxlQUFhQztNQVJmLGFBU0tSLElBVEwsRUExRUYsRUFvRklILFNBQVMsSUFBSSx5QkFBQyxLQUFEO1FBQU8sT0FBTyxFQUFFO1VBQUEsT0FBTSxNQUFJLENBQUNyQixRQUFMLENBQWM7WUFBRXFCLFNBQVMsRUFBRTtVQUFiLENBQWQsQ0FBTjtRQUFBO01BQWhCLEVBcEZqQixDQURGO0lBd0ZEOzs7O0VBNUhxQi9CLFM7O0FBK0h4QkwsaUJBQWlCLENBQUMsMEJBQUQsRUFBNkI7RUFDNUN3RCxLQUFLLEVBQUV0RCxFQUFFLENBQUMsWUFBRCxFQUFlLGVBQWYsQ0FEbUM7RUFFNUN1RCxJQUFJLEVBQUU3QyxTQUZzQztFQUc1QzhDLFFBQVEsRUFBRSxPQUhrQztFQUk1Q0MsUUFBUSxFQUFFLENBQ1J6RCxFQUFFLENBQUMsT0FBRCxFQUFVLGVBQVYsQ0FETSxFQUVSQSxFQUFFLENBQUMsU0FBRCxFQUFZLGVBQVosQ0FGTSxFQUdSQSxFQUFFLENBQUMsT0FBRCxFQUFVLGVBQVYsQ0FITSxFQUlSQSxFQUFFLENBQUMsWUFBRCxFQUFlLGVBQWYsQ0FKTSxFQUtSQSxFQUFFLENBQUMsTUFBRCxFQUFTLGVBQVQsQ0FMTSxDQUprQztFQVc1Q29DLFVBQVUsRUFBRTtJQUNWQyxJQUFJLEVBQUU7TUFDSnFCLElBQUksRUFBRSxRQURGO01BRUosV0FBUztJQUZMLENBREk7SUFLVmxCLEtBQUssRUFBRTtNQUNMa0IsSUFBSSxFQUFFLFFBREQ7TUFFTCxXQUFTO0lBRkosQ0FMRztJQVNWakIsTUFBTSxFQUFFO01BQ05pQixJQUFJLEVBQUUsUUFEQTtNQUVOLFdBQVM7SUFGSCxDQVRFO0lBYVZwQixVQUFVLEVBQUU7TUFDVm9CLElBQUksRUFBRSxTQURJO01BRVYsV0FBUztJQUZDLENBYkY7SUFpQlZoQixVQUFVLEVBQUU7TUFDVmdCLElBQUksRUFBRSxTQURJO01BRVYsV0FBUztJQUZDLENBakJGO0lBcUJWZixVQUFVLEVBQUU7TUFDVmUsSUFBSSxFQUFFLFNBREk7TUFFVixXQUFTO0lBRkMsQ0FyQkY7SUF5QlZkLGFBQWEsRUFBRTtNQUNiYyxJQUFJLEVBQUUsU0FETztNQUViLFdBQVM7SUFGSSxDQXpCTDtJQTZCVmIsTUFBTSxFQUFFO01BQ05hLElBQUksRUFBRSxTQURBO01BRU4sV0FBUztJQUZIO0VBN0JFLENBWGdDO0VBNkM1Q0MsSUFBSSxFQUFFMUIsU0E3Q3NDO0VBOEM1QzJCLElBQUksRUFBRSxjQUFVaEQsS0FBVixFQUFpQjtJQUNyQix3QkFRSUEsS0FBSyxDQUFDd0IsVUFSVjtJQUFBLElBQ0VDLElBREYscUJBQ0VBLElBREY7SUFBQSxJQUVFRyxLQUZGLHFCQUVFQSxLQUZGO0lBQUEsSUFHRUMsTUFIRixxQkFHRUEsTUFIRjtJQUFBLElBSUVDLFVBSkYscUJBSUVBLFVBSkY7SUFBQSxJQUtFQyxVQUxGLHFCQUtFQSxVQUxGO0lBQUEsSUFNRUMsYUFORixxQkFNRUEsYUFORjtJQUFBLElBT0VDLE1BUEYscUJBT0VBLE1BUEY7SUFVQSxPQUNFO01BQ0UsU0FBUyxFQUFDLGVBRFo7TUFFRSxhQUFXUixJQUZiO01BR0UsY0FBWUcsS0FIZDtNQUlFLGVBQWFDLE1BSmY7TUFLRSxhQUFXQyxVQUxiO01BTUUsa0JBQWdCQyxVQU5sQjtNQU9FLGVBQWFDLGFBUGY7TUFRRSxlQUFhQyxNQVJmO01BU0UsS0FBSyxFQUFFO1FBQ0xMLEtBQUssWUFBS0EsS0FBTDtNQURBO0lBVFQsRUFERjtFQWVEO0FBeEUyQyxDQUE3QixDQUFqQixDOzs7Ozs7Ozs7OztBQ3ROQSx5Qzs7Ozs7Ozs7Ozs7QUNBQSx5QyIsImZpbGUiOiJibG9ja3MuYnVpbGQuanMiLCJzb3VyY2VzQ29udGVudCI6WyIgXHQvLyBUaGUgbW9kdWxlIGNhY2hlXG4gXHR2YXIgaW5zdGFsbGVkTW9kdWxlcyA9IHt9O1xuXG4gXHQvLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuIFx0ZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXG4gXHRcdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuIFx0XHRpZihpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSkge1xuIFx0XHRcdHJldHVybiBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXS5leHBvcnRzO1xuIFx0XHR9XG4gXHRcdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG4gXHRcdHZhciBtb2R1bGUgPSBpbnN0YWxsZWRNb2R1bGVzW21vZHVsZUlkXSA9IHtcbiBcdFx0XHRpOiBtb2R1bGVJZCxcbiBcdFx0XHRsOiBmYWxzZSxcbiBcdFx0XHRleHBvcnRzOiB7fVxuIFx0XHR9O1xuXG4gXHRcdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuIFx0XHRtb2R1bGVzW21vZHVsZUlkXS5jYWxsKG1vZHVsZS5leHBvcnRzLCBtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuIFx0XHQvLyBGbGFnIHRoZSBtb2R1bGUgYXMgbG9hZGVkXG4gXHRcdG1vZHVsZS5sID0gdHJ1ZTtcblxuIFx0XHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuIFx0XHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG4gXHR9XG5cblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGVzIG9iamVjdCAoX193ZWJwYWNrX21vZHVsZXNfXylcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubSA9IG1vZHVsZXM7XG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlIGNhY2hlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmMgPSBpbnN0YWxsZWRNb2R1bGVzO1xuXG4gXHQvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9uIGZvciBoYXJtb255IGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uZCA9IGZ1bmN0aW9uKGV4cG9ydHMsIG5hbWUsIGdldHRlcikge1xuIFx0XHRpZighX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIG5hbWUpKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIG5hbWUsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBnZXR0ZXIgfSk7XG4gXHRcdH1cbiBcdH07XG5cbiBcdC8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbiBcdF9fd2VicGFja19yZXF1aXJlX18uciA9IGZ1bmN0aW9uKGV4cG9ydHMpIHtcbiBcdFx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG4gXHRcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG4gXHRcdH1cbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbiBcdH07XG5cbiBcdC8vIGNyZWF0ZSBhIGZha2UgbmFtZXNwYWNlIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDE6IHZhbHVlIGlzIGEgbW9kdWxlIGlkLCByZXF1aXJlIGl0XG4gXHQvLyBtb2RlICYgMjogbWVyZ2UgYWxsIHByb3BlcnRpZXMgb2YgdmFsdWUgaW50byB0aGUgbnNcbiBcdC8vIG1vZGUgJiA0OiByZXR1cm4gdmFsdWUgd2hlbiBhbHJlYWR5IG5zIG9iamVjdFxuIFx0Ly8gbW9kZSAmIDh8MTogYmVoYXZlIGxpa2UgcmVxdWlyZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy50ID0gZnVuY3Rpb24odmFsdWUsIG1vZGUpIHtcbiBcdFx0aWYobW9kZSAmIDEpIHZhbHVlID0gX193ZWJwYWNrX3JlcXVpcmVfXyh2YWx1ZSk7XG4gXHRcdGlmKG1vZGUgJiA4KSByZXR1cm4gdmFsdWU7XG4gXHRcdGlmKChtb2RlICYgNCkgJiYgdHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyAmJiB2YWx1ZSAmJiB2YWx1ZS5fX2VzTW9kdWxlKSByZXR1cm4gdmFsdWU7XG4gXHRcdHZhciBucyA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18ucihucyk7XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShucywgJ2RlZmF1bHQnLCB7IGVudW1lcmFibGU6IHRydWUsIHZhbHVlOiB2YWx1ZSB9KTtcbiBcdFx0aWYobW9kZSAmIDIgJiYgdHlwZW9mIHZhbHVlICE9ICdzdHJpbmcnKSBmb3IodmFyIGtleSBpbiB2YWx1ZSkgX193ZWJwYWNrX3JlcXVpcmVfXy5kKG5zLCBrZXksIGZ1bmN0aW9uKGtleSkgeyByZXR1cm4gdmFsdWVba2V5XTsgfS5iaW5kKG51bGwsIGtleSkpO1xuIFx0XHRyZXR1cm4gbnM7XG4gXHR9O1xuXG4gXHQvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5uID0gZnVuY3Rpb24obW9kdWxlKSB7XG4gXHRcdHZhciBnZXR0ZXIgPSBtb2R1bGUgJiYgbW9kdWxlLl9fZXNNb2R1bGUgP1xuIFx0XHRcdGZ1bmN0aW9uIGdldERlZmF1bHQoKSB7IHJldHVybiBtb2R1bGVbJ2RlZmF1bHQnXTsgfSA6XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0TW9kdWxlRXhwb3J0cygpIHsgcmV0dXJuIG1vZHVsZTsgfTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kKGdldHRlciwgJ2EnLCBnZXR0ZXIpO1xuIFx0XHRyZXR1cm4gZ2V0dGVyO1xuIFx0fTtcblxuIFx0Ly8gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSBmdW5jdGlvbihvYmplY3QsIHByb3BlcnR5KSB7IHJldHVybiBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqZWN0LCBwcm9wZXJ0eSk7IH07XG5cbiBcdC8vIF9fd2VicGFja19wdWJsaWNfcGF0aF9fXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnAgPSBcIlwiO1xuXG5cbiBcdC8vIExvYWQgZW50cnkgbW9kdWxlIGFuZCByZXR1cm4gZXhwb3J0c1xuIFx0cmV0dXJuIF9fd2VicGFja19yZXF1aXJlX18oX193ZWJwYWNrX3JlcXVpcmVfXy5zID0gXCIuL2Jsb2Nrcy9zcmMvYmxvY2tzLmpzXCIpO1xuIiwiY29uc3QgeyBJbnNwZWN0b3JDb250cm9scyB9ID0gd3AuZWRpdG9yO1xyXG5jb25zdCB7IHJlZ2lzdGVyQmxvY2tUeXBlIH0gPSB3cC5ibG9ja3M7XHJcbmNvbnN0IHsgX18gfSA9IHdwLmkxOG47XHJcbmNvbnN0IHsgQ29tcG9uZW50LCBGcmFnbWVudCB9ID0gd3AuZWxlbWVudDtcclxuY29uc3QgeyBQYW5lbEJvZHksIFRleHRDb250cm9sLCBSYW5nZUNvbnRyb2wsIENoZWNrYm94Q29udHJvbCB9ID0gd3AuY29tcG9uZW50cztcclxuXHJcbmNvbnN0IGJsb2NrSWNvbiA9ICgpID0+IHtcclxuICByZXR1cm4gKFxyXG4gICAgPHN2Z1xyXG4gICAgICB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCJcclxuICAgICAgaGVpZ2h0PVwiNDBcIlxyXG4gICAgICB2aWV3Qm94PVwiMCAwIDQ5IDI4XCJcclxuICAgICAgZmlsbD1cIm5vbmVcIlxyXG4gICAgPlxyXG4gICAgICA8cGF0aFxyXG4gICAgICAgIGZpbGwtcnVsZT1cImV2ZW5vZGRcIlxyXG4gICAgICAgIGNsaXAtcnVsZT1cImV2ZW5vZGRcIlxyXG4gICAgICAgIGQ9XCJNMzQuNDc1NyAyMi4wNjE0VjE3LjI5NDFMNDMuMDMyMyAyMy40MDYxQzQzLjUzNjEgMjMuNzY1OSA0NC4xOTg3IDIzLjgxNCA0NC43NDkxIDIzLjUzMDdDNDUuMjk5NiAyMy4yNDc0IDQ1LjY0NTUgMjIuNjgwMyA0NS42NDU1IDIyLjA2MTJWNS41MzQ5MkM0NS42NDU1IDQuOTE1ODcgNDUuMjk5NiA0LjM0ODczIDQ0Ljc0OTEgNC4wNjU0NUM0NC4xOTg3IDMuNzgyMTkgNDMuNTM2MSAzLjgzMDMgNDMuMDMyMyA0LjE5MDEyTDM0LjQ3NTcgMTAuMzAyMVY1LjUzNTA0QzM0LjQ3NTcgMi42MTc0MSAzMS44Nzg0IDAuNTc3MTQ4IDI5LjA5OTggMC41NzcxNDhIOC42MjIzOUM1Ljg0Mzg3IDAuNTc3MTQ4IDMuMjQ2NTggMi42MTc0MSAzLjI0NjU4IDUuNTM1MDRWMjIuMDYxNEMzLjI0NjU4IDI0Ljk3OSA1Ljg0Mzg3IDI3LjAxOTMgOC42MjIzOSAyNy4wMTkzSDI5LjA5OThDMzEuODc4NCAyNy4wMTkzIDM0LjQ3NTcgMjQuOTc5IDM0LjQ3NTcgMjIuMDYxNFpNMjAuMzMxNiAxOC4xNzU5QzE3LjgyMzIgMTYuODkwNiAxNS43NjY4IDE0Ljg0MzEgMTQuNDkwNCAxMi4zMzQ3TDE2LjQ0MDQgMTAuMzg0N0MxNi42ODg2IDEwLjEzNjUgMTYuNzU5NiA5Ljc5MDgxIDE2LjY2MjEgOS40ODA1OUMxNi4zMzQxIDguNDg3ODQgMTYuMTU2OCA3LjQyNDIxIDE2LjE1NjggNi4zMTYyN0MxNi4xNTY4IDUuODI4NzYgMTUuNzU4IDUuNDI5OSAxNS4yNzA0IDUuNDI5OUgxMi4xNjgxQzExLjY4MDcgNS40Mjk5IDExLjI4MTggNS44Mjg3NiAxMS4yODE4IDYuMzE2MjdDMTEuMjgxOCAxNC42MzkzIDE4LjAyNyAyMS4zODQ1IDI2LjM1IDIxLjM4NDVDMjYuODM3NSAyMS4zODQ1IDI3LjIzNjQgMjAuOTg1NiAyNy4yMzY0IDIwLjQ5ODFWMTcuNDA0N0MyNy4yMzY0IDE2LjkxNzIgMjYuODM3NSAxNi41MTgzIDI2LjM1IDE2LjUxODNDMjUuMjUwOSAxNi41MTgzIDI0LjE3ODQgMTYuMzQxIDIzLjE4NTcgMTYuMDEzMUMyMi44NzU1IDE1LjkwNjggMjIuNTIwOSAxNS45ODY1IDIyLjI4MTYgMTYuMjI1OEwyMC4zMzE2IDE4LjE3NTlaTTI1Ljg2MjUgNS40MjEwM0wyNi40OTE4IDYuMDQxNDlMMjAuODk4OSAxMS42MzQ1SDI0LjU3NzNWMTIuNTIwOUgxOS4yNTkxVjcuMjAyNjRIMjAuMTQ1NVYxMS4wMDUxTDI1Ljg2MjUgNS40MjEwM1pcIlxyXG4gICAgICAgIGZpbGw9XCIjNDA3QkZGXCJcclxuICAgICAgLz5cclxuICAgIDwvc3ZnPlxyXG4gICk7XHJcbn07XHJcblxyXG5pbXBvcnQgJy4vc3R5bGUuc2Nzcyc7XHJcbmltcG9ydCAnLi9lZGl0b3Iuc2Nzcyc7XHJcblxyXG5jbGFzcyBQb3B1cCBleHRlbmRzIENvbXBvbmVudCB7XHJcbiAgY29uc3RydWN0b3IocHJvcHMpIHtcclxuICAgIHN1cGVyKHByb3BzKTtcclxuICAgIHRoaXMuc3RhdGUgPSB7XHJcbiAgICAgIGlzSG92ZXJlZDogZmFsc2UsXHJcbiAgICB9O1xyXG4gIH1cclxuXHJcbiAgY29tcG9uZW50RGlkTW91bnQoKSB7XHJcbiAgICAvLyBBdXRvbWF0aWNhbGx5IGhpZGUgdGhlIHBvcHVwIGFmdGVyIDMgc2Vjb25kc1xyXG4gICAgc2V0VGltZW91dCgoKSA9PiB7XHJcbiAgICAgIHRoaXMucHJvcHMub25DbG9zZSgpO1xyXG4gICAgfSwgNTAwMCk7XHJcbiAgfVxyXG5cclxuICBoYW5kbGVNb3VzZU92ZXIgPSAoKSA9PiB7XHJcbiAgICB0aGlzLnNldFN0YXRlKHsgaXNIb3ZlcmVkOiB0cnVlIH0pO1xyXG4gIH07XHJcblxyXG4gIGhhbmRsZU1vdXNlT3V0ID0gKCkgPT4ge1xyXG4gICAgdGhpcy5zZXRTdGF0ZSh7IGlzSG92ZXJlZDogZmFsc2UgfSk7XHJcbiAgfTtcclxuXHJcbiAgcmVuZGVyKCkge1xyXG4gICAgY29uc3QgeyBpc0hvdmVyZWQgfSA9IHRoaXMuc3RhdGU7XHJcbiAgICByZXR1cm4gKFxyXG4gICAgICA8ZGl2IGNsYXNzTmFtZT1cInBvcHVwXCIgc3R5bGU9e3BvcHVwU3R5bGV9PlxyXG4gICAgICAgR2V0IHRoZSB0aGUgPHN0cm9uZz5KaXRzaSBNZWV0IFBybzwvc3Ryb25nPiB0byBlZGl0IHlvdXIgbWVldGluZyBuYW1lLiA8YSBcclxuICAgICAgICBjbGFzc05hbWU9XCJ1cGdyYWRlLW5vd1wiXHJcbiAgICAgICAgc3R5bGU9e3sgLi4ucHJvQnRuU3R5bGUsIGNvbG9yOiBpc0hvdmVyZWQgPyAncmdiKDY4IDM5IDE5KScgOiBwcm9CdG5TdHlsZS5jb2xvciB9fVxyXG4gICAgICAgIHRhcmdldD1cIl9ibGFua1wiXHJcbiAgICAgICAgaHJlZj1cImh0dHBzOi8vZ28ud3Bwb29sLmRldi9HdjVcIlxyXG4gICAgICAgIG9uTW91c2VPdmVyPXt0aGlzLmhhbmRsZU1vdXNlT3Zlcn1cclxuICAgICAgICBvbk1vdXNlT3V0PXt0aGlzLmhhbmRsZU1vdXNlT3V0fVxyXG4gICAgICAgPlVwZ3JhZGUgdG8gUHJvPC9hPlxyXG4gICAgICA8L2Rpdj5cclxuICAgICk7XHJcbiAgfVxyXG59XHJcblxyXG4vLyBEZWZpbmUgdGhlIHN0eWxpbmcgZm9yIHRoZSBwb3B1cFxyXG5jb25zdCBwb3B1cFN0eWxlID0ge1xyXG4gIGJhY2tncm91bmRDb2xvcjogJyNjYzMzMDAnLCBcclxuICBib3JkZXJSYWRpdXM6ICc1cHgnLCAgIFxyXG4gIHRvcDogJzEwcHgnLCAgICAgICAgICAgIFxyXG4gIHJpZ2h0OiAnMTBweCcsICAgICAgICAgXHJcbiAgcGFkZGluZzogJzEwcHgnLCAgIFxyXG4gIGNvbG9yOiAnd2hpdGUnLFxyXG4gIHRleHRBbGlnbjogJ2NlbnRlcicsXHJcbiAgbWFyZ2luVG9wOiAnMTBweCcsXHJcbiAgYm94U2hhZG93OiAnMCAwIDEwcHggcmdiYSgwLCAwLCAwLCAwLjUpJyxcclxufTtcclxuXHJcbmNvbnN0IHByb0J0blN0eWxlID0ge1xyXG4gIGNvbG9yOiAnIzFlMWUxZScsXHJcbiAgZm9udFdlaWdodDogJ2JvbGQnLFxyXG4gIHRleHREZWNvcmF0aW9uOiAnbm9uZScsXHJcbn07XHJcblxyXG5cclxuY2xhc3MgRWRpdEJsb2NrIGV4dGVuZHMgQ29tcG9uZW50IHtcclxuICBjb25zdHJ1Y3Rvcihwcm9wcykge1xyXG4gICAgc3VwZXIocHJvcHMpO1xyXG4gICAgdGhpcy5zdGF0ZSA9IHtcclxuICAgICAgc2hvd1BvcHVwOiBmYWxzZSxcclxuICAgIH07XHJcbiAgfVxyXG5cclxuICBjb21wb25lbnREaWRNb3VudCgpIHtcclxuICAgIGNvbnN0IHtcclxuICAgICAgc2V0QXR0cmlidXRlcyxcclxuICAgICAgYXR0cmlidXRlczogeyBuYW1lLCBmcm9tR2xvYmFsIH0sXHJcbiAgICB9ID0gdGhpcy5wcm9wcztcclxuICAgIGNvbnN0IF9uZXdOYW1lID0gJ1NhbXBsZSBtZWV0aW5nJztcclxuICAgIGlmICghbmFtZSkge1xyXG4gICAgICBzZXRBdHRyaWJ1dGVzKHsgbmFtZTogX25ld05hbWUgfSk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICByZW5kZXIoKSB7XHJcbiAgICBjb25zdCB7IGF0dHJpYnV0ZXMsIHNldEF0dHJpYnV0ZXMgfSA9IHRoaXMucHJvcHM7XHJcblxyXG4gICAgY29uc3Qge1xyXG4gICAgICBuYW1lLFxyXG4gICAgICBmcm9tR2xvYmFsLFxyXG4gICAgICB3aWR0aCxcclxuICAgICAgaGVpZ2h0LFxyXG4gICAgICBhdWRpb011dGVkLFxyXG4gICAgICB2aWRlb011dGVkLFxyXG4gICAgICBzY3JlZW5TaGFyaW5nLFxyXG4gICAgICBpbnZpdGUsXHJcbiAgICB9ID0gYXR0cmlidXRlcztcclxuXHJcbiAgICAvLyBEZXN0cnVjdHVyZSBzaG93UG9wdXAgZnJvbSB0aGlzLnN0YXRlXHJcbiAgICBjb25zdCB7IHNob3dQb3B1cCB9ID0gdGhpcy5zdGF0ZTtcclxuXHJcbiAgICByZXR1cm4gKFxyXG4gICAgICA8RnJhZ21lbnQ+XHJcbiAgICAgICAgPEluc3BlY3RvckNvbnRyb2xzPlxyXG4gICAgICAgICAgPFBhbmVsQm9keSB0aXRsZT17X18oJ1NldHRpbmdzJyl9IGluaXRpYWxPcGVuPXt0cnVlfT5cclxuICAgICAgICAgICAgPFRleHRDb250cm9sXHJcbiAgICAgICAgICAgICAgbGFiZWw9e19fKCdOYW1lJyl9XHJcbiAgICAgICAgICAgICAgdmFsdWU9e25hbWV9XHJcbiAgICAgICAgICAgICAgcmVhZE9ubHk9e3RydWV9XHJcbiAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gdGhpcy5zZXRTdGF0ZSh7IHNob3dQb3B1cDogdHJ1ZSB9KX1cclxuICAgICAgICAgICAgLz5cclxuICAgICAgICAgICAgPENoZWNrYm94Q29udHJvbFxyXG4gICAgICAgICAgICAgIGxhYmVsPXtfXygnQ29uZmlnIGZyb20gZ2xvYmFsJyl9XHJcbiAgICAgICAgICAgICAgY2hlY2tlZD17ZnJvbUdsb2JhbH1cclxuICAgICAgICAgICAgICBvbkNoYW5nZT17KHZhbCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgc2V0QXR0cmlidXRlcyh7IGZyb21HbG9iYWw6IHZhbCB9KTtcclxuICAgICAgICAgICAgICAgIGlmICghZnJvbUdsb2JhbCkge1xyXG4gICAgICAgICAgICAgICAgICBzZXRBdHRyaWJ1dGVzKHtcclxuICAgICAgICAgICAgICAgICAgICB3aWR0aDogcGFyc2VJbnQoaml0c2kubWVldGluZ193aWR0aCksXHJcbiAgICAgICAgICAgICAgICAgICAgaGVpZ2h0OiBwYXJzZUludChqaXRzaS5tZWV0aW5nX2hlaWdodCksXHJcbiAgICAgICAgICAgICAgICAgICAgYXVkaW9NdXRlZDogcGFyc2VJbnQoaml0c2kuc3RhcnR3aXRoYXVkaW9tdXRlZClcclxuICAgICAgICAgICAgICAgICAgICAgID8gdHJ1ZVxyXG4gICAgICAgICAgICAgICAgICAgICAgOiBmYWxzZSxcclxuICAgICAgICAgICAgICAgICAgICB2aWRlb011dGVkOiBwYXJzZUludChqaXRzaS5zdGFydHdpdGh2aWRlb211dGVkKVxyXG4gICAgICAgICAgICAgICAgICAgICAgPyB0cnVlXHJcbiAgICAgICAgICAgICAgICAgICAgICA6IGZhbHNlLFxyXG4gICAgICAgICAgICAgICAgICAgIHNjcmVlblNoYXJpbmc6IHBhcnNlSW50KGppdHNpLnN0YXJ0c2NyZWVuc2hhcmluZylcclxuICAgICAgICAgICAgICAgICAgICAgID8gdHJ1ZVxyXG4gICAgICAgICAgICAgICAgICAgICAgOiBmYWxzZSxcclxuICAgICAgICAgICAgICAgICAgICBpbnZpdGU6IHBhcnNlSW50KGppdHNpLmludml0ZSkgPyB0cnVlIDogZmFsc2UsXHJcbiAgICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgIH19XHJcbiAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgIHshZnJvbUdsb2JhbCAmJiAoXHJcbiAgICAgICAgICAgICAgPGRpdj5cclxuICAgICAgICAgICAgICAgIDxSYW5nZUNvbnRyb2xcclxuICAgICAgICAgICAgICAgICAgbGFiZWw9e19fKCdXaWR0aCcpfVxyXG4gICAgICAgICAgICAgICAgICB2YWx1ZT17d2lkdGh9XHJcbiAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsodmFsKSA9PiBzZXRBdHRyaWJ1dGVzKHsgd2lkdGg6IHZhbCB9KX1cclxuICAgICAgICAgICAgICAgICAgbWluPXsxMDB9XHJcbiAgICAgICAgICAgICAgICAgIG1heD17MjAwMH1cclxuICAgICAgICAgICAgICAgICAgc3RlcD17MTB9XHJcbiAgICAgICAgICAgICAgICAvPlxyXG4gICAgICAgICAgICAgICAgPFJhbmdlQ29udHJvbFxyXG4gICAgICAgICAgICAgICAgICBsYWJlbD17X18oJ0hlaWdodCcpfVxyXG4gICAgICAgICAgICAgICAgICB2YWx1ZT17aGVpZ2h0fVxyXG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KHZhbCkgPT4gc2V0QXR0cmlidXRlcyh7IGhlaWdodDogdmFsIH0pfVxyXG4gICAgICAgICAgICAgICAgICBtaW49ezEwMH1cclxuICAgICAgICAgICAgICAgICAgbWF4PXsyMDAwfVxyXG4gICAgICAgICAgICAgICAgICBzdGVwPXsxMH1cclxuICAgICAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgICAgICA8Q2hlY2tib3hDb250cm9sXHJcbiAgICAgICAgICAgICAgICAgIGxhYmVsPXtfXygnU3RhcnQgd2l0aCBhdWRpbyBtdXRlZCcpfVxyXG4gICAgICAgICAgICAgICAgICBjaGVja2VkPXthdWRpb011dGVkfVxyXG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KHZhbCkgPT4gc2V0QXR0cmlidXRlcyh7IGF1ZGlvTXV0ZWQ6IHZhbCB9KX1cclxuICAgICAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgICAgICA8Q2hlY2tib3hDb250cm9sXHJcbiAgICAgICAgICAgICAgICAgIGxhYmVsPXtfXygnU3RhcnQgd2l0aCB2aWRlbyBtdXRlZCcpfVxyXG4gICAgICAgICAgICAgICAgICBjaGVja2VkPXt2aWRlb011dGVkfVxyXG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KHZhbCkgPT4gc2V0QXR0cmlidXRlcyh7IHZpZGVvTXV0ZWQ6IHZhbCB9KX1cclxuICAgICAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgICAgICA8Q2hlY2tib3hDb250cm9sXHJcbiAgICAgICAgICAgICAgICAgIGxhYmVsPXtfXygnU3RhcnQgd2l0aCBzY3JlZW4gc2hhcmluZycpfVxyXG4gICAgICAgICAgICAgICAgICBjaGVja2VkPXtzY3JlZW5TaGFyaW5nfVxyXG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KHZhbCkgPT4gc2V0QXR0cmlidXRlcyh7IHNjcmVlblNoYXJpbmc6IHZhbCB9KX1cclxuICAgICAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgICAgICA8Q2hlY2tib3hDb250cm9sXHJcbiAgICAgICAgICAgICAgICAgIGxhYmVsPXtfXygnRW5hYmxlIEludml0aW5nJyl9XHJcbiAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e2ludml0ZX1cclxuICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyh2YWwpID0+IHNldEF0dHJpYnV0ZXMoeyBpbnZpdGU6IHZhbCB9KX1cclxuICAgICAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICl9XHJcbiAgICAgICAgICA8L1BhbmVsQm9keT5cclxuICAgICAgICA8L0luc3BlY3RvckNvbnRyb2xzPlxyXG4gICAgICAgIDxkaXZcclxuICAgICAgICAgIGNsYXNzTmFtZT1cImppdHNpLXdyYXBwZXJcIlxyXG4gICAgICAgICAgZGF0YS1uYW1lPXtuYW1lfVxyXG4gICAgICAgICAgZGF0YS13aWR0aD17d2lkdGh9XHJcbiAgICAgICAgICBkYXRhLWhlaWdodD17aGVpZ2h0fVxyXG4gICAgICAgICAgZGF0YS1tdXRlPXthdWRpb011dGVkfVxyXG4gICAgICAgICAgZGF0YS12aWRlb211dGU9e3ZpZGVvTXV0ZWR9XHJcbiAgICAgICAgICBkYXRhLXNjcmVlbj17c2NyZWVuU2hhcmluZ31cclxuICAgICAgICAgIGRhdGEtaW52aXRlPXtpbnZpdGV9XHJcbiAgICAgICAgPntgJHtuYW1lfWB9PC9kaXY+XHJcbiAgICAgICAgIHtzaG93UG9wdXAgJiYgPFBvcHVwIG9uQ2xvc2U9eygpID0+IHRoaXMuc2V0U3RhdGUoeyBzaG93UG9wdXA6IGZhbHNlIH0pfSAvPn1cclxuICAgICAgPC9GcmFnbWVudD5cclxuICAgICk7XHJcbiAgfVxyXG59XHJcblxyXG5yZWdpc3RlckJsb2NrVHlwZSgnaml0c2ktbWVldC13cC9qaXRzaS1tZWV0Jywge1xyXG4gIHRpdGxlOiBfXygnSml0c2kgTWVldCcsICdqaXRzaS1tZWV0LXdwJyksXHJcbiAgaWNvbjogYmxvY2tJY29uLFxyXG4gIGNhdGVnb3J5OiAnZW1iZWQnLFxyXG4gIGtleXdvcmRzOiBbXHJcbiAgICBfXygnaml0c2knLCAnaml0c2ktbWVldC13cCcpLFxyXG4gICAgX18oJ21lZXRpbmcnLCAnaml0c2ktbWVldC13cCcpLFxyXG4gICAgX18oJ3ZpZGVvJywgJ2ppdHNpLW1lZXQtd3AnKSxcclxuICAgIF9fKCdjb25mZXJlbmNlJywgJ2ppdHNpLW1lZXQtd3AnKSxcclxuICAgIF9fKCd6b29tJywgJ2ppdHNpLW1lZXQtd3AnKSxcclxuICBdLFxyXG4gIGF0dHJpYnV0ZXM6IHtcclxuICAgIG5hbWU6IHtcclxuICAgICAgdHlwZTogJ3N0cmluZycsXHJcbiAgICAgIGRlZmF1bHQ6ICcnLFxyXG4gICAgfSxcclxuICAgIHdpZHRoOiB7XHJcbiAgICAgIHR5cGU6ICdudW1iZXInLFxyXG4gICAgICBkZWZhdWx0OiAxMDgwLFxyXG4gICAgfSxcclxuICAgIGhlaWdodDoge1xyXG4gICAgICB0eXBlOiAnbnVtYmVyJyxcclxuICAgICAgZGVmYXVsdDogNzIwLFxyXG4gICAgfSxcclxuICAgIGZyb21HbG9iYWw6IHtcclxuICAgICAgdHlwZTogJ2Jvb2xlYW4nLFxyXG4gICAgICBkZWZhdWx0OiBmYWxzZSxcclxuICAgIH0sXHJcbiAgICBhdWRpb011dGVkOiB7XHJcbiAgICAgIHR5cGU6ICdib29sZWFuJyxcclxuICAgICAgZGVmYXVsdDogZmFsc2UsXHJcbiAgICB9LFxyXG4gICAgdmlkZW9NdXRlZDoge1xyXG4gICAgICB0eXBlOiAnYm9vbGVhbicsXHJcbiAgICAgIGRlZmF1bHQ6IHRydWUsXHJcbiAgICB9LFxyXG4gICAgc2NyZWVuU2hhcmluZzoge1xyXG4gICAgICB0eXBlOiAnYm9vbGVhbicsXHJcbiAgICAgIGRlZmF1bHQ6IGZhbHNlLFxyXG4gICAgfSxcclxuICAgIGludml0ZToge1xyXG4gICAgICB0eXBlOiAnYm9vbGVhbicsXHJcbiAgICAgIGRlZmF1bHQ6IHRydWUsXHJcbiAgICB9LFxyXG4gIH0sXHJcbiAgZWRpdDogRWRpdEJsb2NrLFxyXG4gIHNhdmU6IGZ1bmN0aW9uIChwcm9wcykge1xyXG4gICAgY29uc3Qge1xyXG4gICAgICBuYW1lLFxyXG4gICAgICB3aWR0aCxcclxuICAgICAgaGVpZ2h0LFxyXG4gICAgICBhdWRpb011dGVkLFxyXG4gICAgICB2aWRlb011dGVkLFxyXG4gICAgICBzY3JlZW5TaGFyaW5nLFxyXG4gICAgICBpbnZpdGUsXHJcbiAgICB9ID0gcHJvcHMuYXR0cmlidXRlcztcclxuXHJcbiAgICByZXR1cm4gKFxyXG4gICAgICA8ZGl2XHJcbiAgICAgICAgY2xhc3NOYW1lPVwiaml0c2ktd3JhcHBlclwiXHJcbiAgICAgICAgZGF0YS1uYW1lPXtuYW1lfVxyXG4gICAgICAgIGRhdGEtd2lkdGg9e3dpZHRofVxyXG4gICAgICAgIGRhdGEtaGVpZ2h0PXtoZWlnaHR9XHJcbiAgICAgICAgZGF0YS1tdXRlPXthdWRpb011dGVkfVxyXG4gICAgICAgIGRhdGEtdmlkZW9tdXRlPXt2aWRlb011dGVkfVxyXG4gICAgICAgIGRhdGEtc2NyZWVuPXtzY3JlZW5TaGFyaW5nfVxyXG4gICAgICAgIGRhdGEtaW52aXRlPXtpbnZpdGV9XHJcbiAgICAgICAgc3R5bGU9e3tcclxuICAgICAgICAgIHdpZHRoOiBgJHt3aWR0aH1weGAsXHJcbiAgICAgICAgfX1cclxuICAgICAgPjwvZGl2PlxyXG4gICAgKTtcclxuICB9LFxyXG59KTtcclxuIiwiLy8gcmVtb3ZlZCBieSBleHRyYWN0LXRleHQtd2VicGFjay1wbHVnaW4iLCIvLyByZW1vdmVkIGJ5IGV4dHJhY3QtdGV4dC13ZWJwYWNrLXBsdWdpbiJdLCJzb3VyY2VSb290IjoiIn0=