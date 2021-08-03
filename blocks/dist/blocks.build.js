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

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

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

  function EditBlock(props) {
    _classCallCheck(this, EditBlock);

    return _possibleConstructorReturn(this, _getPrototypeOf(EditBlock).call(this, props));
  }

  _createClass(EditBlock, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this$props = this.props,
          setAttributes = _this$props.setAttributes,
          name = _this$props.attributes.name;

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
  keywords: [__('jitsi', 'jitsi-meet-wp'), __('meet', 'jitsi-meet-wp')],
  attributes: {
    name: {
      type: 'string',
      "default": ''
    },
    width: {
      type: 'number',
      "default": '700'
    },
    height: {
      type: 'number',
      "default": '700'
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vLy4vYmxvY2tzL3NyYy9ibG9ja3MuanMiLCJ3ZWJwYWNrOi8vLy4vYmxvY2tzL3NyYy9lZGl0b3Iuc2NzcyIsIndlYnBhY2s6Ly8vLi9ibG9ja3Mvc3JjL3N0eWxlLnNjc3MiXSwibmFtZXMiOlsiSW5zcGVjdG9yQ29udHJvbHMiLCJ3cCIsImVkaXRvciIsInJlZ2lzdGVyQmxvY2tUeXBlIiwiYmxvY2tzIiwiX18iLCJpMThuIiwiZWxlbWVudCIsIkNvbXBvbmVudCIsIkZyYWdtZW50IiwiY29tcG9uZW50cyIsIlBhbmVsQm9keSIsIlRleHRDb250cm9sIiwiUmFuZ2VDb250cm9sIiwiQ2hlY2tib3hDb250cm9sIiwiYmxvY2tJY29uIiwiRWRpdEJsb2NrIiwicHJvcHMiLCJzZXRBdHRyaWJ1dGVzIiwibmFtZSIsImF0dHJpYnV0ZXMiLCJfbmV3TmFtZSIsIk1hdGgiLCJyYW5kb20iLCJ0b1N0cmluZyIsInN1YnN0cmluZyIsIndpZHRoIiwiaGVpZ2h0IiwiYXVkaW9NdXRlZCIsInZpZGVvTXV0ZWQiLCJzY3JlZW5TaGFyaW5nIiwidmFsIiwidGl0bGUiLCJpY29uIiwiY2F0ZWdvcnkiLCJrZXl3b3JkcyIsInR5cGUiLCJlZGl0Iiwic2F2ZSJdLCJtYXBwaW5ncyI6IjtRQUFBO1FBQ0E7O1FBRUE7UUFDQTs7UUFFQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTs7UUFFQTtRQUNBOztRQUVBO1FBQ0E7O1FBRUE7UUFDQTtRQUNBOzs7UUFHQTtRQUNBOztRQUVBO1FBQ0E7O1FBRUE7UUFDQTtRQUNBO1FBQ0EsMENBQTBDLGdDQUFnQztRQUMxRTtRQUNBOztRQUVBO1FBQ0E7UUFDQTtRQUNBLHdEQUF3RCxrQkFBa0I7UUFDMUU7UUFDQSxpREFBaUQsY0FBYztRQUMvRDs7UUFFQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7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QUFrQzVDQyxNQUFJLEVBQUVyQixTQWxDc0M7QUFtQzVDc0IsTUFBSSxFQUFFLGNBQVVyQixLQUFWLEVBQWtCO0FBQUEsNEJBU3BCQSxLQUFLLENBQUNHLFVBVGM7QUFBQSxRQUdkRCxJQUhjLHFCQUdkQSxJQUhjO0FBQUEsUUFJZE8sS0FKYyxxQkFJZEEsS0FKYztBQUFBLFFBS2RDLE1BTGMscUJBS2RBLE1BTGM7QUFBQSxRQU1kQyxVQU5jLHFCQU1kQSxVQU5jO0FBQUEsUUFPZEMsVUFQYyxxQkFPZEEsVUFQYztBQUFBLFFBUWRDLGFBUmMscUJBUWRBLGFBUmM7QUFXeEIsV0FDVTtBQUNJLGVBQVMsRUFBQyxlQURkO0FBRUksbUJBQVdYLElBRmY7QUFHSSxvQkFBWU8sS0FIaEI7QUFJSSxxQkFBYUMsTUFKakI7QUFLSSxtQkFBV0MsVUFMZjtBQU1JLHdCQUFnQkMsVUFOcEI7QUFPSSxxQkFBYUMsYUFQakI7QUFRSSxXQUFLLEVBQUU7QUFDSEosYUFBSyxZQUFLQSxLQUFMO0FBREY7QUFSWCxNQURWO0FBY0E7QUE1RDRDLENBQTdCLENBQWpCLEM7Ozs7Ozs7Ozs7O0FDbkdBLHlDOzs7Ozs7Ozs7OztBQ0FBLHlDIiwiZmlsZSI6ImJsb2Nrcy5idWlsZC5qcyIsInNvdXJjZXNDb250ZW50IjpbIiBcdC8vIFRoZSBtb2R1bGUgY2FjaGVcbiBcdHZhciBpbnN0YWxsZWRNb2R1bGVzID0ge307XG5cbiBcdC8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG4gXHRmdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cbiBcdFx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG4gXHRcdGlmKGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdKSB7XG4gXHRcdFx0cmV0dXJuIGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdLmV4cG9ydHM7XG4gXHRcdH1cbiBcdFx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcbiBcdFx0dmFyIG1vZHVsZSA9IGluc3RhbGxlZE1vZHVsZXNbbW9kdWxlSWRdID0ge1xuIFx0XHRcdGk6IG1vZHVsZUlkLFxuIFx0XHRcdGw6IGZhbHNlLFxuIFx0XHRcdGV4cG9ydHM6IHt9XG4gXHRcdH07XG5cbiBcdFx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG4gXHRcdG1vZHVsZXNbbW9kdWxlSWRdLmNhbGwobW9kdWxlLmV4cG9ydHMsIG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG4gXHRcdC8vIEZsYWcgdGhlIG1vZHVsZSBhcyBsb2FkZWRcbiBcdFx0bW9kdWxlLmwgPSB0cnVlO1xuXG4gXHRcdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG4gXHRcdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbiBcdH1cblxuXG4gXHQvLyBleHBvc2UgdGhlIG1vZHVsZXMgb2JqZWN0IChfX3dlYnBhY2tfbW9kdWxlc19fKVxuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5tID0gbW9kdWxlcztcblxuIFx0Ly8gZXhwb3NlIHRoZSBtb2R1bGUgY2FjaGVcbiBcdF9fd2VicGFja19yZXF1aXJlX18uYyA9IGluc3RhbGxlZE1vZHVsZXM7XG5cbiBcdC8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb24gZm9yIGhhcm1vbnkgZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5kID0gZnVuY3Rpb24oZXhwb3J0cywgbmFtZSwgZ2V0dGVyKSB7XG4gXHRcdGlmKCFfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZXhwb3J0cywgbmFtZSkpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgbmFtZSwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGdldHRlciB9KTtcbiBcdFx0fVxuIFx0fTtcblxuIFx0Ly8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuIFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yID0gZnVuY3Rpb24oZXhwb3J0cykge1xuIFx0XHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcbiBcdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcbiBcdFx0fVxuIFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuIFx0fTtcblxuIFx0Ly8gY3JlYXRlIGEgZmFrZSBuYW1lc3BhY2Ugb2JqZWN0XG4gXHQvLyBtb2RlICYgMTogdmFsdWUgaXMgYSBtb2R1bGUgaWQsIHJlcXVpcmUgaXRcbiBcdC8vIG1vZGUgJiAyOiBtZXJnZSBhbGwgcHJvcGVydGllcyBvZiB2YWx1ZSBpbnRvIHRoZSBuc1xuIFx0Ly8gbW9kZSAmIDQ6IHJldHVybiB2YWx1ZSB3aGVuIGFscmVhZHkgbnMgb2JqZWN0XG4gXHQvLyBtb2RlICYgOHwxOiBiZWhhdmUgbGlrZSByZXF1aXJlXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLnQgPSBmdW5jdGlvbih2YWx1ZSwgbW9kZSkge1xuIFx0XHRpZihtb2RlICYgMSkgdmFsdWUgPSBfX3dlYnBhY2tfcmVxdWlyZV9fKHZhbHVlKTtcbiBcdFx0aWYobW9kZSAmIDgpIHJldHVybiB2YWx1ZTtcbiBcdFx0aWYoKG1vZGUgJiA0KSAmJiB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICYmIHZhbHVlLl9fZXNNb2R1bGUpIHJldHVybiB2YWx1ZTtcbiBcdFx0dmFyIG5zID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcbiBcdFx0X193ZWJwYWNrX3JlcXVpcmVfXy5yKG5zKTtcbiBcdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KG5zLCAnZGVmYXVsdCcsIHsgZW51bWVyYWJsZTogdHJ1ZSwgdmFsdWU6IHZhbHVlIH0pO1xuIFx0XHRpZihtb2RlICYgMiAmJiB0eXBlb2YgdmFsdWUgIT0gJ3N0cmluZycpIGZvcih2YXIga2V5IGluIHZhbHVlKSBfX3dlYnBhY2tfcmVxdWlyZV9fLmQobnMsIGtleSwgZnVuY3Rpb24oa2V5KSB7IHJldHVybiB2YWx1ZVtrZXldOyB9LmJpbmQobnVsbCwga2V5KSk7XG4gXHRcdHJldHVybiBucztcbiBcdH07XG5cbiBcdC8vIGdldERlZmF1bHRFeHBvcnQgZnVuY3Rpb24gZm9yIGNvbXBhdGliaWxpdHkgd2l0aCBub24taGFybW9ueSBtb2R1bGVzXG4gXHRfX3dlYnBhY2tfcmVxdWlyZV9fLm4gPSBmdW5jdGlvbihtb2R1bGUpIHtcbiBcdFx0dmFyIGdldHRlciA9IG1vZHVsZSAmJiBtb2R1bGUuX19lc01vZHVsZSA/XG4gXHRcdFx0ZnVuY3Rpb24gZ2V0RGVmYXVsdCgpIHsgcmV0dXJuIG1vZHVsZVsnZGVmYXVsdCddOyB9IDpcbiBcdFx0XHRmdW5jdGlvbiBnZXRNb2R1bGVFeHBvcnRzKCkgeyByZXR1cm4gbW9kdWxlOyB9O1xuIFx0XHRfX3dlYnBhY2tfcmVxdWlyZV9fLmQoZ2V0dGVyLCAnYScsIGdldHRlcik7XG4gXHRcdHJldHVybiBnZXR0ZXI7XG4gXHR9O1xuXG4gXHQvLyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGxcbiBcdF9fd2VicGFja19yZXF1aXJlX18ubyA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHkpIHsgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChvYmplY3QsIHByb3BlcnR5KTsgfTtcblxuIFx0Ly8gX193ZWJwYWNrX3B1YmxpY19wYXRoX19cbiBcdF9fd2VicGFja19yZXF1aXJlX18ucCA9IFwiXCI7XG5cblxuIFx0Ly8gTG9hZCBlbnRyeSBtb2R1bGUgYW5kIHJldHVybiBleHBvcnRzXG4gXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXyhfX3dlYnBhY2tfcmVxdWlyZV9fLnMgPSBcIi4vYmxvY2tzL3NyYy9ibG9ja3MuanNcIik7XG4iLCJjb25zdCB7IEluc3BlY3RvckNvbnRyb2xzIH0gPSB3cC5lZGl0b3I7XHJcbmNvbnN0IHsgcmVnaXN0ZXJCbG9ja1R5cGUgfSA9IHdwLmJsb2NrcztcclxuY29uc3QgeyBfXyB9ID0gd3AuaTE4bjtcclxuY29uc3QgeyBDb21wb25lbnQsIEZyYWdtZW50IH0gPSB3cC5lbGVtZW50O1xyXG5jb25zdCB7IFBhbmVsQm9keSwgVGV4dENvbnRyb2wsIFJhbmdlQ29udHJvbCwgQ2hlY2tib3hDb250cm9sIH0gPSB3cC5jb21wb25lbnRzO1xyXG5cclxuY29uc3QgYmxvY2tJY29uID0gKCkgPT4ge1xyXG5cdHJldHVybiAoXHJcblx0XHQ8c3ZnIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiBpZD1cIkNhcGFfMVwiIGVuYWJsZUJhY2tncm91bmQ9XCJuZXcgMCAwIDUxMiA1MTJcIiBoZWlnaHQ9XCI1MTJcIiB2aWV3Qm94PVwiMCAwIDUxMiA1MTJcIiB3aWR0aD1cIjUxMlwiPjxnPjxwYXRoIGQ9XCJtMjk2IDI1NmMwLTIyLjA1Ni0xNy45NDQtNDAtNDAtNDBzLTQwIDE3Ljk0NC00MCA0MCAxNy45NDQgNDAgNDAgNDAgNDAtMTcuOTQ0IDQwLTQwem0tNDAgMjBjLTExLjAyOCAwLTIwLTguOTcyLTIwLTIwczguOTcyLTIwIDIwLTIwIDIwIDguOTcyIDIwIDIwLTguOTcyIDIwLTIwIDIwelwiLz48cGF0aCBkPVwibTcwIDQ3NmgxNDFjNS41MjIgMCAxMC00LjQ3NyAxMC0xMHMtNC40NzgtMTAtMTAtMTBoLTE0MWMtMjQuMTQ2IDAtNDQuMzUtMTcuMjA2LTQ4Ljk5NS00MC4wMWg0NjkuOTljLTQuNjQ1IDIyLjgwNC0yNC44NDkgNDAuMDEtNDguOTk1IDQwLjAxaC0xNDFjLTUuNTIyIDAtMTAgNC40NzctMTAgMTBzNC40NzggMTAgMTAgMTBoMTQxYzM4LjU5OCAwIDcwLTMxLjQwMiA3MC03MCAwLTUuNTIzLTQuNDc4LTEwLTEwLTEwaC0zNXYtMjYwYzAtNS41MjMtNC40NzgtMTAtMTAtMTBoLTcxdi04MGMwLTMuNjg4LTIuMDMtNy4wNzctNS4yODEtOC44MTctMy4yNTItMS43NC03LjE5OS0xLjU0OS0xMC4yNjYuNDk3bC03NC40NTMgNDkuNjM1di00MS4zMTVjMC01LjUyMy00LjQ3OC0xMC0xMC0xMGgtMTUwYy01LjUyMiAwLTEwIDQuNDc3LTEwIDEwdjgwaC03MWMtNS41MjIgMC0xMCA0LjQ3Ny0xMCAxMHYyNjBoLTM1Yy01LjUyMiAwLTEwIDQuNDc3LTEwIDEwIDAgMzguNTk4IDMxLjQwMiA3MCA3MCA3MHptMjM2LTgwaC0xMDB2LTMwYzAtMjcuNTcgMjIuNDMtNTAgNTAtNTBzNTAgMjIuNDMgNTAgNTB6bTYwLTMzMS4zMTV2ODIuNjNsLTYxLjk3My00MS4zMTV6bS0yMjAtOC42ODVoMTMwdjEwMGgtMTMwem0tODEgOTBoNjF2MjBjMCA1LjUyMyA0LjQ3OCAxMCAxMCAxMGgxNTBjNS41MjIgMCAxMC00LjQ3NyAxMC0xMHYtNDEuMzE1bDc0LjQ1MyA0OS42MzVjMy4wNzMgMi4wNDkgNy4wMTkgMi4yMzQgMTAuMjY2LjQ5NyAzLjI1MS0xLjc0IDUuMjgxLTUuMTI5IDUuMjgxLTguODE3di0yMGg2MXYyNTBoLTEyMXYtMzBjMC0zOC41OTgtMzEuNDAyLTcwLTcwLTcwcy03MCAzMS40MDItNzAgNzB2MzBoLTEyMXpcIi8+PGNpcmNsZSBjeD1cIjI1NlwiIGN5PVwiNDY2XCIgcj1cIjEwXCIvPjwvZz48L3N2Zz5cclxuXHQpXHJcbn1cclxuXHJcbmltcG9ydCAnLi9zdHlsZS5zY3NzJztcclxuaW1wb3J0ICcuL2VkaXRvci5zY3NzJztcclxuXHJcbmNsYXNzIEVkaXRCbG9jayBleHRlbmRzIENvbXBvbmVudHtcclxuXHRjb25zdHJ1Y3Rvcihwcm9wcykge1xyXG5cdFx0c3VwZXIoIHByb3BzICk7XHJcbiAgICB9XHJcbiAgICBcclxuICAgIGNvbXBvbmVudERpZE1vdW50KCkge1xyXG4gICAgICAgIGNvbnN0IHsgc2V0QXR0cmlidXRlcywgYXR0cmlidXRlczogeyBuYW1lIH0gfSA9IHRoaXMucHJvcHM7XHJcbiAgICAgICAgY29uc3QgX25ld05hbWUgPSBNYXRoLnJhbmRvbSgpLnRvU3RyaW5nKDM2KS5zdWJzdHJpbmcoMiwgMTUpO1xyXG4gICAgICAgIGlmICghbmFtZSkge1xyXG4gICAgICAgICAgICBzZXRBdHRyaWJ1dGVzKHsgbmFtZTogX25ld05hbWUgfSk7XHJcbiAgICAgICAgfSBcclxuICAgIH1cclxuXHJcblx0cmVuZGVyKCl7XHJcblx0XHRjb25zdCB7XHJcblx0XHRcdGF0dHJpYnV0ZXMsXHJcblx0XHRcdHNldEF0dHJpYnV0ZXNcclxuICAgICAgICB9ID0gdGhpcy5wcm9wcztcclxuICAgICAgICBcclxuICAgICAgICBjb25zdCB7XHJcbiAgICAgICAgICAgIG5hbWUsXHJcbiAgICAgICAgICAgIHdpZHRoLFxyXG4gICAgICAgICAgICBoZWlnaHQsXHJcbiAgICAgICAgICAgIGF1ZGlvTXV0ZWQsXHJcbiAgICAgICAgICAgIHZpZGVvTXV0ZWQsXHJcbiAgICAgICAgICAgIHNjcmVlblNoYXJpbmdcclxuICAgICAgICB9ID0gYXR0cmlidXRlcztcclxuXHJcblx0XHRyZXR1cm4oXHJcblx0XHRcdDxGcmFnbWVudD5cclxuICAgICAgICAgICAgICAgIDxJbnNwZWN0b3JDb250cm9scz5cclxuICAgICAgICAgICAgICAgICAgICA8UGFuZWxCb2R5IHRpdGxlPXtfXygnU2V0dGluZ3MnKX0gaW5pdGlhbE9wZW49e3RydWV9PlxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8VGV4dENvbnRyb2xcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxhYmVsPXtfXygnTmFtZScpfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9eyBuYW1lIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsgKCB2YWwgKSA9PiBzZXRBdHRyaWJ1dGVzKHtuYW1lOiB2YWx9KSB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDxSYW5nZUNvbnRyb2xcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxhYmVsPXtfXygnV2lkdGgnKX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlPXsgd2lkdGggfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyAoIHZhbCApID0+IHNldEF0dHJpYnV0ZXMoe3dpZHRoOiB2YWx9KSB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBtaW49eyAxMDAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbWF4PXsgMjAwMCB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdGVwPXsgMTAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAvPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8UmFuZ2VDb250cm9sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsYWJlbD17X18oJ0hlaWdodCcpfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9eyBoZWlnaHQgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyAoIHZhbCApID0+IHNldEF0dHJpYnV0ZXMoe2hlaWdodDogdmFsfSkgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbWluPXsgMTAwIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1heD17IDIwMDAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc3RlcD17IDEwIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgLz5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPENoZWNrYm94Q29udHJvbFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbGFiZWw9e19fKCdTdGFydCB3aXRoIGF1ZGlvIG11dGVkJyl9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjaGVja2VkPXsgYXVkaW9NdXRlZCB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNoYW5nZT17IHZhbCA9PiBzZXRBdHRyaWJ1dGVzKHthdWRpb011dGVkOiB2YWx9KSB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIC8+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDxDaGVja2JveENvbnRyb2xcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxhYmVsPXtfXygnU3RhcnQgd2l0aCB2aWRlbyBtdXRlZCcpfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2hlY2tlZD17IHZpZGVvTXV0ZWQgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eyB2YWwgPT4gc2V0QXR0cmlidXRlcyh7dmlkZW9NdXRlZDogdmFsfSkgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAvPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8Q2hlY2tib3hDb250cm9sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsYWJlbD17X18oJ1N0YXJ0IHdpdGggc2NyZWVuIHNoYXJpbmcnKX1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9eyBzY3JlZW5TaGFyaW5nIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2hhbmdlPXsgdmFsID0+IHNldEF0dHJpYnV0ZXMoe3NjcmVlblNoYXJpbmc6IHZhbH0pIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgLz5cclxuICAgICAgICAgICAgICAgICAgICA8L1BhbmVsQm9keT4gICAgICAgICAgICAgICAgICAgIFxyXG4gICAgICAgICAgICAgICAgPC9JbnNwZWN0b3JDb250cm9scz5cclxuICAgICAgICAgICAgICAgIDxkaXYgXHJcbiAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiaml0c2ktd3JhcHBlclwiIFxyXG4gICAgICAgICAgICAgICAgICAgIGRhdGEtbmFtZT17bmFtZX0gXHJcbiAgICAgICAgICAgICAgICAgICAgZGF0YS13aWR0aD17d2lkdGh9IFxyXG4gICAgICAgICAgICAgICAgICAgIGRhdGEtaGVpZ2h0PXtoZWlnaHR9XHJcbiAgICAgICAgICAgICAgICAgICAgZGF0YS1tdXRlPXthdWRpb011dGVkfVxyXG4gICAgICAgICAgICAgICAgICAgIGRhdGEtdmlkZW9tdXRlPXt2aWRlb011dGVkfVxyXG4gICAgICAgICAgICAgICAgICAgIGRhdGEtc2NyZWVuPXtzY3JlZW5TaGFyaW5nfVxyXG4gICAgICAgICAgICAgICAgPntgaHR0cHM6Ly9tZWV0LmppdC5zaS8ke25hbWV9YH08L2Rpdj5cclxuXHRcdFx0PC9GcmFnbWVudD5cclxuXHRcdCk7XHJcblx0fVxyXG59XHJcblxyXG5yZWdpc3RlckJsb2NrVHlwZSgnaml0c2ktbWVldC13cC9qaXRzaS1tZWV0Jywge1xyXG4gIHRpdGxlOiBfXygnSml0c2kgTWVldCcsICdqaXRzaS1tZWV0LXdwJyksXHJcbiAgaWNvbjogYmxvY2tJY29uLFxyXG4gIGNhdGVnb3J5OiAnZW1iZWQnLFxyXG4gIGtleXdvcmRzOiBbXHJcblx0XHRfXyggJ2ppdHNpJywgJ2ppdHNpLW1lZXQtd3AnICksXHJcblx0XHRfXyggJ21lZXQnLCAnaml0c2ktbWVldC13cCcgKVxyXG5cdF0sXHJcbiAgYXR0cmlidXRlczoge1xyXG4gICAgbmFtZToge1xyXG4gICAgICAgIHR5cGU6ICdzdHJpbmcnLFxyXG4gICAgICAgIGRlZmF1bHQ6ICcnXHJcbiAgICB9LFxyXG4gICAgd2lkdGg6IHtcclxuICAgICAgICB0eXBlOiAnbnVtYmVyJyxcclxuICAgICAgICBkZWZhdWx0OiAnNzAwJ1xyXG4gICAgfSxcclxuICAgIGhlaWdodDoge1xyXG4gICAgICAgIHR5cGU6ICdudW1iZXInLFxyXG4gICAgICAgIGRlZmF1bHQ6ICc3MDAnXHJcbiAgICB9LFxyXG4gICAgYXVkaW9NdXRlZDoge1xyXG4gICAgICAgIHR5cGU6ICdib29sZWFuJyxcclxuICAgICAgICBkZWZhdWx0OiBmYWxzZVxyXG4gICAgfSxcclxuICAgIHZpZGVvTXV0ZWQ6IHtcclxuICAgICAgICB0eXBlOiAnYm9vbGVhbicsXHJcbiAgICAgICAgZGVmYXVsdDogdHJ1ZVxyXG4gICAgfSxcclxuICAgIHNjcmVlblNoYXJpbmc6IHtcclxuICAgICAgICB0eXBlOiAnYm9vbGVhbicsXHJcbiAgICAgICAgZGVmYXVsdDogZmFsc2VcclxuICAgIH1cclxuICB9LFxyXG4gIGVkaXQ6IEVkaXRCbG9jayxcclxuICBzYXZlOiBmdW5jdGlvbiggcHJvcHMgKSB7XHJcblxyXG5cdFx0Y29uc3Qge1xyXG4gICAgICAgICAgICBuYW1lLFxyXG4gICAgICAgICAgICB3aWR0aCxcclxuICAgICAgICAgICAgaGVpZ2h0LFxyXG4gICAgICAgICAgICBhdWRpb011dGVkLFxyXG4gICAgICAgICAgICB2aWRlb011dGVkLFxyXG4gICAgICAgICAgICBzY3JlZW5TaGFyaW5nXHJcblx0XHR9ID0gcHJvcHMuYXR0cmlidXRlcztcclxuXHJcblx0XHRyZXR1cm4gKFxyXG4gICAgICAgICAgICA8ZGl2IFxyXG4gICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiaml0c2ktd3JhcHBlclwiIFxyXG4gICAgICAgICAgICAgICAgZGF0YS1uYW1lPXtuYW1lfSBcclxuICAgICAgICAgICAgICAgIGRhdGEtd2lkdGg9e3dpZHRofSBcclxuICAgICAgICAgICAgICAgIGRhdGEtaGVpZ2h0PXtoZWlnaHR9XHJcbiAgICAgICAgICAgICAgICBkYXRhLW11dGU9e2F1ZGlvTXV0ZWR9XHJcbiAgICAgICAgICAgICAgICBkYXRhLXZpZGVvbXV0ZT17dmlkZW9NdXRlZH1cclxuICAgICAgICAgICAgICAgIGRhdGEtc2NyZWVuPXtzY3JlZW5TaGFyaW5nfVxyXG4gICAgICAgICAgICAgICAgc3R5bGU9e3tcclxuICAgICAgICAgICAgICAgICAgICB3aWR0aDogYCR7d2lkdGh9cHhgXHJcbiAgICAgICAgICAgICAgICB9fVxyXG4gICAgICAgICAgICAgICAgPjwvZGl2PlxyXG5cdFx0KTtcclxuXHR9XHJcbn0pO1xyXG4iLCIvLyByZW1vdmVkIGJ5IGV4dHJhY3QtdGV4dC13ZWJwYWNrLXBsdWdpbiIsIi8vIHJlbW92ZWQgYnkgZXh0cmFjdC10ZXh0LXdlYnBhY2stcGx1Z2luIl0sInNvdXJjZVJvb3QiOiIifQ==