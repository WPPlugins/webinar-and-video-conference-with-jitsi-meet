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

      if (!fromGlobal) {
        setAttributes({
          width: parseInt(jitsi.meeting_width),
          height: parseInt(jitsi.meeting_height),
          audioMuted: parseInt(jitsi.startwithaudiomuted) ? true : false,
          videoMuted: parseInt(jitsi.startwithvideomuted) ? true : false,
          screenSharing: parseInt(jitsi.startscreensharing) ? true : false,
          fromGlobal: true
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
          width = attributes.width,
          height = attributes.height,
          audioMuted = attributes.audioMuted,
          videoMuted = attributes.videoMuted,
          screenSharing = attributes.screenSharing;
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
      }), wp.element.createElement(RangeControl, {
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
      }))), wp.element.createElement("div", {
        className: "jitsi-wrapper",
        "data-name": name,
        "data-width": width,
        "data-height": height,
        "data-mute": audioMuted,
        "data-videomute": videoMuted,
        "data-screen": screenSharing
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
        screenSharing = _props$attributes.screenSharing;
    return wp.element.createElement("div", {
      className: "jitsi-wrapper",
      "data-name": name,
      "data-width": width,
      "data-height": height,
      "data-mute": audioMuted,
      "data-videomute": videoMuted,
      "data-screen": screenSharing,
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vYmxvY2tzL3NyYy9ibG9ja3MuanMiLCJ3ZWJwYWNrOi8vLy4vYmxvY2tzL3NyYy9lZGl0b3Iuc2NzcyIsIndlYnBhY2s6Ly8vLi9ibG9ja3Mvc3JjL3N0eWxlLnNjc3MiXSwibmFtZXMiOlsiSW5zcGVjdG9yQ29udHJvbHMiLCJ3cCIsImVkaXRvciIsInJlZ2lzdGVyQmxvY2tUeXBlIiwiYmxvY2tzIiwiX18iLCJpMThuIiwiZWxlbWVudCIsIkNvbXBvbmVudCIsIkZyYWdtZW50IiwiY29tcG9uZW50cyIsIlBhbmVsQm9keSIsIlRleHRDb250cm9sIiwiUmFuZ2VDb250cm9sIiwiQ2hlY2tib3hDb250cm9sIiwiYmxvY2tJY29uIiwiRWRpdEJsb2NrIiwicHJvcHMiLCJzZXRBdHRyaWJ1dGVzIiwiYXR0cmlidXRlcyIsIm5hbWUiLCJmcm9tR2xvYmFsIiwiX25ld05hbWUiLCJNYXRoIiwicmFuZG9tIiwidG9TdHJpbmciLCJzdWJzdHJpbmciLCJ3aWR0aCIsInBhcnNlSW50Iiwiaml0c2kiLCJtZWV0aW5nX3dpZHRoIiwiaGVpZ2h0IiwibWVldGluZ19oZWlnaHQiLCJhdWRpb011dGVkIiwic3RhcnR3aXRoYXVkaW9tdXRlZCIsInZpZGVvTXV0ZWQiLCJzdGFydHdpdGh2aWRlb211dGVkIiwic2NyZWVuU2hhcmluZyIsInN0YXJ0c2NyZWVuc2hhcmluZyIsInZhbCIsInRpdGxlIiwiaWNvbiIsImNhdGVnb3J5Iiwia2V5d29yZHMiLCJ0eXBlIiwiZWRpdCIsInNhdmUiXSwibWFwcGluZ3MiOiI7UUFBQTtRQUNBOztRQUVBO1FBQ0E7O1FBRUE7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7O1FBRUE7UUFDQTs7UUFFQTtRQUNBOztRQUVBO1FBQ0E7UUFDQTs7O1FBR0E7UUFDQTs7UUFFQTtRQUNBOztRQUVBO1FBQ0E7UUFDQTtRQUNBLDBDQUEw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aUJBQVM7QUFGRTtBQXpCTCxHQVhnQztBQXlDNUNDLE1BQUksRUFBRTdCLFNBekNzQztBQTBDNUM4QixNQUFJLEVBQUUsY0FBVTdCLEtBQVYsRUFBa0I7QUFFeEIsNEJBT0lBLEtBQUssQ0FBQ0UsVUFQVjtBQUFBLFFBQ1VDLElBRFYscUJBQ1VBLElBRFY7QUFBQSxRQUVVTyxLQUZWLHFCQUVVQSxLQUZWO0FBQUEsUUFHVUksTUFIVixxQkFHVUEsTUFIVjtBQUFBLFFBSVVFLFVBSlYscUJBSVVBLFVBSlY7QUFBQSxRQUtVRSxVQUxWLHFCQUtVQSxVQUxWO0FBQUEsUUFNVUUsYUFOVixxQkFNVUEsYUFOVjtBQVNBLFdBQ1U7QUFDSSxlQUFTLEVBQUMsZUFEZDtBQUVJLG1CQUFXakIsSUFGZjtBQUdJLG9CQUFZTyxLQUhoQjtBQUlJLHFCQUFhSSxNQUpqQjtBQUtJLG1CQUFXRSxVQUxmO0FBTUksd0JBQWdCRSxVQU5wQjtBQU9JLHFCQUFhRSxhQVBqQjtBQVFJLFdBQUssRUFBRTtBQUNIVixhQUFLLFlBQUtBLEtBQUw7QUFERjtBQVJYLE1BRFY7QUFjQTtBQW5FNEMsQ0FBN0IsQ0FBakIsQzs7Ozs7Ozs7Ozs7QUM3R0EseUM7Ozs7Ozs7Ozs7O0FDQUEseUMiLCJmaWxlIjoiYmxvY2tzLmJ1aWxkLmpzIiwic291cmNlc0NvbnRlbnQiOlsiIFx0Ly8gVGhlIG1vZHVsZSBjYWNoZVxuIFx0dmFyIGluc3RhbGxlZE1vZHVsZXMgPSB7fTtcblxuIFx0Ly8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbiBcdGZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblxuIFx0XHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcbiBcdFx0aWYoaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0pIHtcbiBcdFx0XHRyZXR1cm4gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0uZXhwb3J0cztcbiBcdFx0fVxuIFx0XHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuIFx0XHR2YXIgbW9kdWxlID0gaW5zdGFsbGVkTW9kdWxlc1ttb2R1bGVJZF0gPSB7XG4gXHRcdFx0aTogbW9kdWxlSWQsXG4gXHRcdFx0bDogZmFsc2UsXG4gXHRcdFx0ZXhwb3J0czoge31cbiBcdFx0fTtcblxuIFx0XHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cbiBcdFx0bW9kdWxlc1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cbiBcdFx0Ly8gRmxhZyB0aGUgbW9kdWxlIGFzIGxvYWRlZFxuIFx0XHRtb2R1bGUubCA9IHRydWU7XG5cbiBcdFx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcbiBcdFx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xuIFx0fVxuXG5cbiBcdC8vIGV4cG9zZSB0aGUgbW9kdWxlcyBvYmplY3QgKF9fd2VicGFja19tb2R1bGVzX18pXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm0gPSBtb2R1bGVzO1xuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZSBjYWNoZVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5jID0gaW5zdGFsbGVkTW9kdWxlcztcblxuIFx0Ly8gZGVmaW5lIGdldHRlciBmdW5jdGlvbiBmb3IgaGFybW9ueSBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSBmdW5jdGlvbihleHBvcnRzLCBuYW1lLCBnZXR0ZXIpIHtcbiBcdFx0aWYoIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBuYW1lKSkge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBuYW1lLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZ2V0dGVyIH0pO1xuIFx0XHR9XG4gXHR9O1xuXG4gXHQvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSBmdW5jdGlvbihleHBvcnRzKSB7XG4gXHRcdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuIFx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuIFx0XHR9XG4gXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG4gXHR9O1xuXG4gXHQvLyBjcmVhdGUgYSBmYWtlIG5hbWVzcGFjZSBvYmplY3RcbiBcdC8vIG1vZGUgJiAxOiB2YWx1ZSBpcyBhIG1vZHVsZSBpZCwgcmVxdWlyZSBpdFxuIFx0Ly8gbW9kZSAmIDI6IG1lcmdlIGFsbCBwcm9wZXJ0aWVzIG9mIHZhbHVlIGludG8gdGhlIG5zXG4gXHQvLyBtb2RlICYgNDogcmV0dXJuIHZhbHVlIHdoZW4gYWxyZWFkeSBucyBvYmplY3RcbiBcdC8vIG1vZGUgJiA4fDE6IGJlaGF2ZSBsaWtlIHJlcXVpcmVcbiBcdF9fd2VicGFja19yZXF1aXJlX18udCA9IGZ1bmN0aW9uKHZhbHVlLCBtb2RlKSB7XG4gXHRcdGlmKG1vZGUgJiAxKSB2YWx1ZSA9IF9fd2VicGFja19yZXF1aXJlX18odmFsdWUpO1xuIFx0XHRpZihtb2RlICYgOCkgcmV0dXJuIHZhbHVlO1xuIFx0XHRpZigobW9kZSAmIDQpICYmIHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgdmFsdWUgJiYgdmFsdWUuX19lc01vZHVsZSkgcmV0dXJuIHZhbHVlO1xuIFx0XHR2YXIgbnMgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLnIobnMpO1xuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkobnMsICdkZWZhdWx0JywgeyBlbnVtZXJhYmxlOiB0cnVlLCB2YWx1ZTogdmFsdWUgfSk7XG4gXHRcdGlmKG1vZGUgJiAyICYmIHR5cGVvZiB2YWx1ZSAhPSAnc3RyaW5nJykgZm9yKHZhciBrZXkgaW4gdmFsdWUpIF9fd2VicGFja19yZXF1aXJlX18uZChucywga2V5LCBmdW5jdGlvbihrZXkpIHsgcmV0dXJuIHZhbHVlW2tleV07IH0uYmluZChudWxsLCBrZXkpKTtcbiBcdFx0cmV0dXJuIG5zO1xuIFx0fTtcblxuIFx0Ly8gZ2V0RGVmYXVsdEV4cG9ydCBmdW5jdGlvbiBmb3IgY29tcGF0aWJpbGl0eSB3aXRoIG5vbi1oYXJtb255IG1vZHVsZXNcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubiA9IGZ1bmN0aW9uKG1vZHVsZSkge1xuIFx0XHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cbiBcdFx0XHRmdW5jdGlvbiBnZXREZWZhdWx0KCkgeyByZXR1cm4gbW9kdWxlWydkZWZhdWx0J107IH0gOlxuIFx0XHRcdGZ1bmN0aW9uIGdldE1vZHVsZUV4cG9ydHMoKSB7IHJldHVybiBtb2R1bGU7IH07XG4gXHRcdF9fd2VicGFja19yZXF1aXJlX18uZChnZXR0ZXIsICdhJywgZ2V0dGVyKTtcbiBcdFx0cmV0dXJuIGdldHRlcjtcbiBcdH07XG5cbiBcdC8vIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbFxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5vID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0eSkgeyByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iamVjdCwgcHJvcGVydHkpOyB9O1xuXG4gXHQvLyBfX3dlYnBhY2tfcHVibGljX3BhdGhfX1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5wID0gXCJcIjtcblxuXG4gXHQvLyBMb2FkIGVudHJ5IG1vZHVsZSBhbmQgcmV0dXJuIGV4cG9ydHNcbiBcdHJldHVybiBfX3dlYnBhY2tfcmVxdWlyZV9fKF9fd2VicGFja19yZXF1aXJlX18ucyA9IFwiLi9ibG9ja3Mvc3JjL2Jsb2Nrcy5qc1wiKTtcbiIsImNvbnN0IHsgSW5zcGVjdG9yQ29udHJvbHMgfSA9IHdwLmVkaXRvcjtcclxuY29uc3QgeyByZWdpc3RlckJsb2NrVHlwZSB9ID0gd3AuYmxvY2tzO1xyXG5jb25zdCB7IF9fIH0gPSB3cC5pMThuO1xyXG5jb25zdCB7IENvbXBvbmVudCwgRnJhZ21lbnQgfSA9IHdwLmVsZW1lbnQ7XHJcbmNvbnN0IHsgUGFuZWxCb2R5LCBUZXh0Q29udHJvbCwgUmFuZ2VDb250cm9sLCBDaGVja2JveENvbnRyb2wgfSA9IHdwLmNvbXBvbmVudHM7XHJcblxyXG5jb25zdCBibG9ja0ljb24gPSAoKSA9PiB7XHJcblx0cmV0dXJuIChcclxuXHRcdDxzdmcgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIGlkPVwiQ2FwYV8xXCIgZW5hYmxlQmFja2dyb3VuZD1cIm5ldyAwIDAgNTEyIDUxMlwiIGhlaWdodD1cIjUxMlwiIHZpZXdCb3g9XCIwIDAgNTEyIDUxMlwiIHdpZHRoPVwiNTEyXCI+PGc+PHBhdGggZD1cIm0yOTYgMjU2YzAtMjIuMDU2LTE3Ljk0NC00MC00MC00MHMtNDAgMTcuOTQ0LTQwIDQwIDE3Ljk0NCA0MCA0MCA0MCA0MC0xNy45NDQgNDAtNDB6bS00MCAyMGMtMTEuMDI4IDAtMjAtOC45NzItMjAtMjBzOC45NzItMjAgMjAtMjAgMjAgOC45NzIgMjAgMjAtOC45NzIgMjAtMjAgMjB6XCIvPjxwYXRoIGQ9XCJtNzAgNDc2aDE0MWM1LjUyMiAwIDEwLTQuNDc3IDEwLTEwcy00LjQ3OC0xMC0xMC0xMGgtMTQxYy0yNC4xNDYgMC00NC4zNS0xNy4yMDYtNDguOTk1LTQwLjAxaDQ2OS45OWMtNC42NDUgMjIuODA0LTI0Ljg0OSA0MC4wMS00OC45OTUgNDAuMDFoLTE0MWMtNS41MjIgMC0xMCA0LjQ3Ny0xMCAxMHM0LjQ3OCAxMCAxMCAxMGgxNDFjMzguNTk4IDAgNzAtMzEuNDAyIDcwLTcwIDAtNS41MjMtNC40NzgtMTAtMTAtMTBoLTM1di0yNjBjMC01LjUyMy00LjQ3OC0xMC0xMC0xMGgtNzF2LTgwYzAtMy42ODgtMi4wMy03LjA3Ny01LjI4MS04LjgxNy0zLjI1Mi0xLjc0LTcuMTk5LTEuNTQ5LTEwLjI2Ni40OTdsLTc0LjQ1MyA0OS42MzV2LTQxLjMxNWMwLTUuNTIzLTQuNDc4LTEwLTEwLTEwaC0xNTBjLTUuNTIyIDAtMTAgNC40NzctMTAgMTB2ODBoLTcxYy01LjUyMiAwLTEwIDQuNDc3LTEwIDEwdjI2MGgtMzVjLTUuNTIyIDAtMTAgNC40NzctMTAgMTAgMCAzOC41OTggMzEuNDAyIDcwIDcwIDcwem0yMzYtODBoLTEwMHYtMzBjMC0yNy41NyAyMi40My01MCA1MC01MHM1MCAyMi40MyA1MCA1MHptNjAtMzMxLjMxNXY4Mi42M2wtNjEuOTczLTQxLjMxNXptLTIyMC04LjY4NWgxMzB2MTAwaC0xMzB6bS04MSA5MGg2MXYyMGMwIDUuNTIzIDQuNDc4IDEwIDEwIDEwaDE1MGM1LjUyMiAwIDEwLTQuNDc3IDEwLTEwdi00MS4zMTVsNzQuNDUzIDQ5LjYzNWMzLjA3MyAyLjA0OSA3LjAxOSAyLjIzNCAxMC4yNjYuNDk3IDMuMjUxLTEuNzQgNS4yODEtNS4xMjkgNS4yODEtOC44MTd2LTIwaDYxdjI1MGgtMTIxdi0zMGMwLTM4LjU5OC0zMS40MDItNzAtNzAtNzBzLTcwIDMxLjQwMi03MCA3MHYzMGgtMTIxelwiLz48Y2lyY2xlIGN4PVwiMjU2XCIgY3k9XCI0NjZcIiByPVwiMTBcIi8+PC9nPjwvc3ZnPlxyXG5cdClcclxufVxyXG5cclxuaW1wb3J0ICcuL3N0eWxlLnNjc3MnO1xyXG5pbXBvcnQgJy4vZWRpdG9yLnNjc3MnO1xyXG5cclxuY2xhc3MgRWRpdEJsb2NrIGV4dGVuZHMgQ29tcG9uZW50e1xyXG5cdGNvbnN0cnVjdG9yKHByb3BzKSB7XHJcblx0XHRzdXBlciggcHJvcHMgKTtcclxuICAgIH1cclxuICAgIFxyXG4gICAgY29tcG9uZW50RGlkTW91bnQoKSB7XHJcbiAgICAgICAgY29uc3QgeyBzZXRBdHRyaWJ1dGVzLCBhdHRyaWJ1dGVzOiB7IG5hbWUsIGZyb21HbG9iYWwgfSB9ID0gdGhpcy5wcm9wcztcclxuICAgICAgICBjb25zdCBfbmV3TmFtZSA9IE1hdGgucmFuZG9tKCkudG9TdHJpbmcoMzYpLnN1YnN0cmluZygyLCAxNSk7XHJcbiAgICAgICAgaWYgKCFuYW1lKSB7XHJcbiAgICAgICAgICAgIHNldEF0dHJpYnV0ZXMoeyBuYW1lOiBfbmV3TmFtZSB9KTtcclxuICAgICAgICB9IFxyXG4gICAgICAgIGlmKCFmcm9tR2xvYmFsKXtcclxuICAgICAgICAgICAgc2V0QXR0cmlidXRlcyh7XHJcbiAgICAgICAgICAgICAgICB3aWR0aDogcGFyc2VJbnQoaml0c2kubWVldGluZ193aWR0aCksIFxyXG4gICAgICAgICAgICAgICAgaGVpZ2h0OiBwYXJzZUludChqaXRzaS5tZWV0aW5nX2hlaWdodCksIFxyXG4gICAgICAgICAgICAgICAgYXVkaW9NdXRlZDogcGFyc2VJbnQoaml0c2kuc3RhcnR3aXRoYXVkaW9tdXRlZCkgPyB0cnVlIDogZmFsc2UsIFxyXG4gICAgICAgICAgICAgICAgdmlkZW9NdXRlZDpwYXJzZUludChqaXRzaS5zdGFydHdpdGh2aWRlb211dGVkKSA/IHRydWUgOiBmYWxzZSwgXHJcbiAgICAgICAgICAgICAgICBzY3JlZW5TaGFyaW5nOnBhcnNlSW50KGppdHNpLnN0YXJ0c2NyZWVuc2hhcmluZykgPyB0cnVlIDogZmFsc2UsIFxyXG4gICAgICAgICAgICAgICAgZnJvbUdsb2JhbDogdHJ1ZVxyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICB9IFxyXG4gICAgfVxyXG5cclxuXHRyZW5kZXIoKXtcclxuXHRcdGNvbnN0IHtcclxuXHRcdFx0YXR0cmlidXRlcyxcclxuXHRcdFx0c2V0QXR0cmlidXRlc1xyXG4gICAgICAgIH0gPSB0aGlzLnByb3BzO1xyXG4gICAgICAgIFxyXG4gICAgICAgIGNvbnN0IHtcclxuICAgICAgICAgICAgbmFtZSxcclxuICAgICAgICAgICAgd2lkdGgsXHJcbiAgICAgICAgICAgIGhlaWdodCxcclxuICAgICAgICAgICAgYXVkaW9NdXRlZCxcclxuICAgICAgICAgICAgdmlkZW9NdXRlZCxcclxuICAgICAgICAgICAgc2NyZWVuU2hhcmluZ1xyXG4gICAgICAgIH0gPSBhdHRyaWJ1dGVzO1xyXG5cclxuXHRcdHJldHVybihcclxuXHRcdFx0PEZyYWdtZW50PlxyXG4gICAgICAgICAgICAgICAgPEluc3BlY3RvckNvbnRyb2xzPlxyXG4gICAgICAgICAgICAgICAgICAgIDxQYW5lbEJvZHkgdGl0bGU9e19fKCdTZXR0aW5ncycpfSBpbml0aWFsT3Blbj17dHJ1ZX0+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDxUZXh0Q29udHJvbFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbGFiZWw9e19fKCdOYW1lJyl9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17IG5hbWUgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyAoIHZhbCApID0+IHNldEF0dHJpYnV0ZXMoe25hbWU6IHZhbH0pIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgLz5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPFJhbmdlQ29udHJvbFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbGFiZWw9e19fKCdXaWR0aCcpfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9eyB3aWR0aCB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17ICggdmFsICkgPT4gc2V0QXR0cmlidXRlcyh7d2lkdGg6IHZhbH0pIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1pbj17IDEwMCB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBtYXg9eyAyMDAwIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN0ZXA9eyAxMCB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDxSYW5nZUNvbnRyb2xcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxhYmVsPXtfXygnSGVpZ2h0Jyl9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZT17IGhlaWdodCB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17ICggdmFsICkgPT4gc2V0QXR0cmlidXRlcyh7aGVpZ2h0OiB2YWx9KSB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBtaW49eyAxMDAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbWF4PXsgMjAwMCB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdGVwPXsgMTAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAvPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8Q2hlY2tib3hDb250cm9sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsYWJlbD17X18oJ1N0YXJ0IHdpdGggYXVkaW8gbXV0ZWQnKX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9eyBhdWRpb011dGVkIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsgdmFsID0+IHNldEF0dHJpYnV0ZXMoe2F1ZGlvTXV0ZWQ6IHZhbH0pIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgLz5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPENoZWNrYm94Q29udHJvbFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbGFiZWw9e19fKCdTdGFydCB3aXRoIHZpZGVvIG11dGVkJyl9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXsgdmlkZW9NdXRlZCB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17IHZhbCA9PiBzZXRBdHRyaWJ1dGVzKHt2aWRlb011dGVkOiB2YWx9KSB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDxDaGVja2JveENvbnRyb2xcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxhYmVsPXtfXygnU3RhcnQgd2l0aCBzY3JlZW4gc2hhcmluZycpfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17IHNjcmVlblNoYXJpbmcgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyB2YWwgPT4gc2V0QXR0cmlidXRlcyh7c2NyZWVuU2hhcmluZzogdmFsfSkgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAvPlxyXG4gICAgICAgICAgICAgICAgICAgIDwvUGFuZWxCb2R5PiAgICAgICAgICAgICAgICAgICAgXHJcbiAgICAgICAgICAgICAgICA8L0luc3BlY3RvckNvbnRyb2xzPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBcclxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJqaXRzaS13cmFwcGVyXCIgXHJcbiAgICAgICAgICAgICAgICAgICAgZGF0YS1uYW1lPXtuYW1lfSBcclxuICAgICAgICAgICAgICAgICAgICBkYXRhLXdpZHRoPXt3aWR0aH0gXHJcbiAgICAgICAgICAgICAgICAgICAgZGF0YS1oZWlnaHQ9e2hlaWdodH1cclxuICAgICAgICAgICAgICAgICAgICBkYXRhLW11dGU9e2F1ZGlvTXV0ZWR9XHJcbiAgICAgICAgICAgICAgICAgICAgZGF0YS12aWRlb211dGU9e3ZpZGVvTXV0ZWR9XHJcbiAgICAgICAgICAgICAgICAgICAgZGF0YS1zY3JlZW49e3NjcmVlblNoYXJpbmd9XHJcbiAgICAgICAgICAgICAgICA+e2BodHRwczovL21lZXQuaml0LnNpLyR7bmFtZX1gfTwvZGl2PlxyXG5cdFx0XHQ8L0ZyYWdtZW50PlxyXG5cdFx0KTtcclxuXHR9XHJcbn1cclxuXHJcbnJlZ2lzdGVyQmxvY2tUeXBlKCdqaXRzaS1tZWV0LXdwL2ppdHNpLW1lZXQnLCB7XHJcbiAgdGl0bGU6IF9fKCdKaXRzaSBNZWV0JywgJ2ppdHNpLW1lZXQtd3AnKSxcclxuICBpY29uOiBibG9ja0ljb24sXHJcbiAgY2F0ZWdvcnk6ICdlbWJlZCcsXHJcbiAga2V5d29yZHM6IFtcclxuICAgIF9fKCAnaml0c2knLCAnaml0c2ktbWVldC13cCcgKSxcclxuICAgIF9fKCAnbWVldGluZycsICdqaXRzaS1tZWV0LXdwJyApLFxyXG4gICAgX18oICd2aWRlbycsICdqaXRzaS1tZWV0LXdwJyApLFxyXG4gICAgX18oICdjb25mZXJlbmNlJywgJ2ppdHNpLW1lZXQtd3AnICksXHJcbiAgICBfXyggJ3pvb20nLCAnaml0c2ktbWVldC13cCcgKVxyXG4gIF0sXHJcbiAgYXR0cmlidXRlczoge1xyXG4gICAgbmFtZToge1xyXG4gICAgICAgIHR5cGU6ICdzdHJpbmcnLFxyXG4gICAgICAgIGRlZmF1bHQ6ICcnXHJcbiAgICB9LFxyXG4gICAgd2lkdGg6IHtcclxuICAgICAgICB0eXBlOiAnbnVtYmVyJyxcclxuICAgICAgICBkZWZhdWx0OiAxMDgwXHJcbiAgICB9LFxyXG4gICAgaGVpZ2h0OiB7XHJcbiAgICAgICAgdHlwZTogJ251bWJlcicsXHJcbiAgICAgICAgZGVmYXVsdDogNzIwXHJcbiAgICB9LFxyXG4gICAgZnJvbUdsb2JhbDoge1xyXG4gICAgICAgIHR5cGU6ICdib29sZWFuJyxcclxuICAgICAgICBkZWZhdWx0OiBmYWxzZVxyXG4gICAgfSxcclxuICAgIGF1ZGlvTXV0ZWQ6IHtcclxuICAgICAgICB0eXBlOiAnYm9vbGVhbicsXHJcbiAgICAgICAgZGVmYXVsdDogZmFsc2VcclxuICAgIH0sXHJcbiAgICB2aWRlb011dGVkOiB7XHJcbiAgICAgICAgdHlwZTogJ2Jvb2xlYW4nLFxyXG4gICAgICAgIGRlZmF1bHQ6IHRydWVcclxuICAgIH0sXHJcbiAgICBzY3JlZW5TaGFyaW5nOiB7XHJcbiAgICAgICAgdHlwZTogJ2Jvb2xlYW4nLFxyXG4gICAgICAgIGRlZmF1bHQ6IGZhbHNlXHJcbiAgICB9XHJcbiAgfSxcclxuICBlZGl0OiBFZGl0QmxvY2ssXHJcbiAgc2F2ZTogZnVuY3Rpb24oIHByb3BzICkge1xyXG5cclxuXHRcdGNvbnN0IHtcclxuICAgICAgICAgICAgbmFtZSxcclxuICAgICAgICAgICAgd2lkdGgsXHJcbiAgICAgICAgICAgIGhlaWdodCxcclxuICAgICAgICAgICAgYXVkaW9NdXRlZCxcclxuICAgICAgICAgICAgdmlkZW9NdXRlZCxcclxuICAgICAgICAgICAgc2NyZWVuU2hhcmluZ1xyXG5cdFx0fSA9IHByb3BzLmF0dHJpYnV0ZXM7XHJcblxyXG5cdFx0cmV0dXJuIChcclxuICAgICAgICAgICAgPGRpdiBcclxuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImppdHNpLXdyYXBwZXJcIiBcclxuICAgICAgICAgICAgICAgIGRhdGEtbmFtZT17bmFtZX0gXHJcbiAgICAgICAgICAgICAgICBkYXRhLXdpZHRoPXt3aWR0aH0gXHJcbiAgICAgICAgICAgICAgICBkYXRhLWhlaWdodD17aGVpZ2h0fVxyXG4gICAgICAgICAgICAgICAgZGF0YS1tdXRlPXthdWRpb011dGVkfVxyXG4gICAgICAgICAgICAgICAgZGF0YS12aWRlb211dGU9e3ZpZGVvTXV0ZWR9XHJcbiAgICAgICAgICAgICAgICBkYXRhLXNjcmVlbj17c2NyZWVuU2hhcmluZ31cclxuICAgICAgICAgICAgICAgIHN0eWxlPXt7XHJcbiAgICAgICAgICAgICAgICAgICAgd2lkdGg6IGAke3dpZHRofXB4YFxyXG4gICAgICAgICAgICAgICAgfX1cclxuICAgICAgICAgICAgICAgID48L2Rpdj5cclxuXHRcdCk7XHJcblx0fVxyXG59KTtcclxuIiwiLy8gcmVtb3ZlZCBieSBleHRyYWN0LXRleHQtd2VicGFjay1wbHVnaW4iLCIvLyByZW1vdmVkIGJ5IGV4dHJhY3QtdGV4dC13ZWJwYWNrLXBsdWdpbiJdLCJzb3VyY2VSb290IjoiIn0=