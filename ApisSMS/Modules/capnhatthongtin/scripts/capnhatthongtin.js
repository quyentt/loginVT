/*----------------------------------------------
--Author: 
--Phone: 
--Date of created: 
--Input: 
--Output:
--API URL: SMS_ThongTinDangKy
--Note:
--Updated by:
--Date of updated:
----------------------------------------------*/
function CapNhatThongTin() { };
CapNhatThongTin.prototype = {
    valid_TTDK: [],
    html_TTDK: {},
    input_TTDK: {},
    strDoiTuong_Id: '',

    init: function () {
        var me = this;
        /*------------------------------------------
		--Discription: Initial system
		-------------------------------------------*/
        edu.system.page_load();
        /*------------------------------------------
		--Discription: config ThongTinDangKy
		-------------------------------------------*/
        me.html_TTDK = {
            table_id: "tbldata_TTDK",
            prefix_id: "delete_",
            regexp: /chkSelect_TTDK/g,
            chkOne: "chkSelectOne_TTDK",
            btn_edit: "btnEditRole_TTDK",
            btn_save_id: "btnSave",
            btn_save_tl: "Lưu",
        };
        me.input_TTDK = {
            strSMS_DoiTuong_Id: "",
            strSoDienThoai: "txtSoDienThoai",
            strEmail: "",
            strTinhTrang_Id: "",
            strNguoiThucHien_Id: "",
            strId: "",

            strSMS_DoiTuong_Id_Search: "",
            strTinhTrang_Id_Search: "",
            strNguoiThucHien_Id_Search: "",
            strTuKhoa_Search: "",
            pageIndex_Search: "",
            pageSize_Search: "",
        };
        me.valid_TTDK = [
			//{ "MA": me.input_TTDK.strSMS_DoiTuong_Id, "THONGTIN1": "1" },
			{ "MA": me.input_TTDK.strSoDienThoai, "THONGTIN1": "1" },
			//{ "MA": me.input_TTDK.strEmail, "THONGTIN1": "1" },
			//{ "MA": me.input_TTDK.strTinhTrang_Id, "THONGTIN1": "1" },
			//1-empty, 2-float, 3-int, 4-date, seperated by "#" character...
        ];
        /*------------------------------------------
		--Discription:initial ThanhToanNapTien
		-------------------------------------------*/
        me.getList_DKDV();
        /*------------------------------------------
		--Discription: Action_main ThanhToanNapTien
		--Order: Nạp tiền/ lịch sử
		-------------------------------------------*/
        $("#tbldata_KKDV").delegate(".btnCapNhat", "click", function () {
            var id = this.id;
            var strDoiTuong_Id = edu.util.cutPrefixId(/capnhat_/g, id);
            if (edu.util.checkValue(strDoiTuong_Id)) {
                me.strDoiTuong_Id = strDoiTuong_Id;
                me.rewrite();
                me.popup();
                me.getList_TTDK();
            }
            else {
                edu.system.alert("Chưa khởi tạo được đối tượng, vui lòng thực hiện lại!");
            }
        });
        $("#tbldata_KKDV").delegate(".btnLichSu", "click", function () {
            var id = this.id;
            var strDoiTuong_Id = edu.util.cutPrefixId(/lichsu_/g, id);
            if (edu.util.checkValue(strDoiTuong_Id)) {
                me.strDoiTuong_Id = strDoiTuong_Id;
                me.popup_LichSu();
            }
            else {
                edu.system.alert("Chưa khởi tạo được đối tượng, vui lòng thực hiện lại!");
            }
        });
        $("#btnSave").click(function () {
            var valid = edu.util.checkInputForm_Valid(me.valid_TTDK);
            if (valid == true) {
                me.save_TTDK();
            }
        });
        $("#btnSearch_CNTT").click(function () {
            me.getList_DKDV();
        });
        $("#btnRefresh_CNTT").click(function () {
            me.getList_DKDV();
        });
        /*------------------------------------------
		--Discription: Load Select ThongTinDangKy
		-------------------------------------------*/
    },
    /*------------------------------------------
	--Discription: Hàm chung ThongTinDangKy
	-------------------------------------------*/
    popup: function () {
        var me = this;
        $("#btnNotifyModal").remove();
        $("#myModal").modal("show");
    },
    rewrite: function () {
        //reset id
        var me = this;
        me.input_TTDK.strId = "";
        //
        var arrId = ["txtSoDienThoai"];
        edu.util.resetValByArrId(arrId);
    },
    /*------------------------------------------
	--Discription: Danh mục ThongTinDangKy
	-------------------------------------------*/
    save_TTDK: function () {
        var me = this;
        var obj_notify = {};
        //--Edit
        var obj_save = {
            'action': 'SMS_ThongTinDangKy/ThemMoi',
            
            'strId': me.input_TTDK.strId,
            'strNguoiThucHien_Id': edu.system.userId,
            'strSMS_DoiTuong_Id': me.strDoiTuong_Id,
            'strSoDienThoai': edu.util.getValById(me.input_TTDK.strSoDienThoai),
            'strEmail': '',
            'strTinhTrang_Id': 1,
        };
        //default
        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    if (!edu.util.checkValue(me.input_TTDK.strId)) {
                        var obj = {
                            content: "Thêm mới thành công!",
                            type: "i"
                        }
                        edu.system.alertOnModal(obj);
                    }
                    me.getList_TTDK();
                }
                else {
                    var obj = {
                        content: "Lỗi: " + data.Message,
                        type: "w"
                    }
                    edu.system.alertOnModal(obj);
                }
                
            },
            error: function (er) {
                
                var obj = {
                    content: "Lỗi (er): " + JSON.stringify(er),
                    type: "w"
                }
                edu.system.alertOnModal(obj);
            },
            type: "POST",
            action: obj_save.action,
            
            contentType: true,
            data: obj_save,
            fakedb: [
            ]
        }, false, false, false, null);
    },
    getList_TTDK: function () {
        var me = this;

        //--Edit
        var obj_list = {
            'action': 'SMS_ThongTinDangKy/LayDanhSach',
            
            'pageIndex': edu.system.pageIndex_default,
            'pageSize': edu.system.pageSize_default,
            'strSMS_DoiTuong_Id': me.strDoiTuong_Id,
            'strTinhTrang_Id': 1,
            'strNguoiThucHien_Id': '',
            'strTuKhoa': '',
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    me.dt_TTDK = data.Data;
                    me.genTable_TTDK(data.Data, data.Pager);
                }
                else {
                    edu.system.alert("Lỗi: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("Lỗi (er): " + JSON.stringify(er), "w");
            },
            type: "GET",
            action: obj_list.action,
            
            contentType: true,
            data: obj_list,
            fakedb: [

            ]
        }, false, false, false, null);
    },
    getDetail_TTDK: function (strId) {
        var me = this;
        //view data --Edit
        var obj_detail = {
            'action': 'SMS_ThongTinDangKy/LayChiTiet',
            
            'strId': me.input_TTDK.strId
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    var mystring = JSON.stringify(data.Data);
                    var json = $.parseJSON(mystring);
                    if (json.length > 0) {
                        me.dt_TTDK = data.Data;
                        me.viewForm_TTDK(data.Data[0]);
                    }
                    else {
                        console.log("Lỗi ");
                    }
                }
                else {
                    edu.system.alert("Lỗi: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("Lỗi (er): " + JSON.stringify(er), "w");
            },
            type: "GET",
            action: obj_detail.action,
            
            contentType: true,
            data: obj_detail,
            fakedb: [
            ]
        }, false, false, false, null);
    },
    delete_TTDK: function (Ids) {
        var me = this;
        //--Edit
        var obj_delete = {
            'action': 'SMS_ThongTinDangKy/Xoa',
            
            'strId': Ids,
            'strNguoiThucHien_Id': edu.system.userId,
        }
        //default
        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    var obj = {
                        content: "Xóa thành công!",
                        type: "i"
                    }
                    edu.system.alertOnModal(obj);
                    me.getList_TTDK();
                }
                else {
                    var obj = {
                        content: "Lỗi: " + data.Message,
                        type: "w"
                    }
                    edu.system.alertOnModal(obj);
                }
                
            },
            error: function (er) {
                
                var obj = {
                    content: "Lỗi (er): " + JSON.stringify(er),
                    type: "w"
                }
                edu.system.alertOnModal(obj);
            },
            type: "POST",
            action: obj_delete.action,
            
            contentType: true,
            data: obj_delete,
            fakedb: [
            ]
        }, false, false, false, null);
    },
    /*------------------------------------------
	--Discription: Generating html on interface ThongTinDangKy
	--ULR:  Modules
	-------------------------------------------*/
    genTable_TTDK: function (data, iPager) {
        var me = this;
        var jsonForm = {
            strTable_Id: me.html_TTDK.table_id,
            aaData: data,
            sort: true,
            colPos: {
                left: [],
                right: [2],
                fix: [0]
            },
            aoColumns: [
            {
                "mDataProp": "SODIENTHOAI"
            }
            , {
                "mData": "Xoa",
                "mRender": function (nRow, aData) {
                    return '<a title="Xóa" class="btnDelete" id="'+ me.html_TTDK.prefix_id + aData.ID + '" href="#"><i class="fa fa-trash"></i></a>';
                }
            }
            ]
        };
        edu.system.loadToTable_data(jsonForm);
        /*III. Callback*/
    },
    viewForm_TTDK: function (data) {
        var me = this;
        //call popup --Edit
        me.popup();
        //view data --Edit
        edu.util.viewValById(me.input_TTDK.strSMS_DoiTuong_Id, data.strSMS_DoiTuong_Id);
        edu.util.viewValById(me.input_TTDK.strSoDienThoai, data.strSoDienThoai);
        edu.util.viewValById(me.input_TTDK.strEmail, data.strEmail);
        edu.util.viewValById(me.input_TTDK.strTinhTrang_Id, data.strTinhTrang_Id);
        edu.util.viewValById(me.input_TTDK.strNguoiThucHien_Id, data.strNguoiThucHien_Id);
        edu.util.viewValById(me.input_TTDK.strId, data.strId);
    },
    /*------------------------------------------
	--Discription: Danh mục DangKyDichVu
	-------------------------------------------*/
    getList_DKDV: function () {
        var me = this;

        //--Edit
        var obj_list = {
            'action': 'SMS_DangKyDichVu/LayDanhSach',
            
            'pageIndex': edu.system.pageIndex_default,
            'pageSize': edu.system.pageSize_default,
            'strTinhTrang_Id': 1,
            'strSMS_DoiTuong_Id': "",
            'strNguoiThucHien_Id': "",
            'strTuKhoa': $("#txtSearch_CNTT").val(),
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    me.genTable_DKDV(data.Data, data.Pager);
                }
                else {
                    edu.system.alert("Lỗi: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("Lỗi (er): " + JSON.stringify(er), "w");
            },
            type: "GET",
            action: obj_list.action,
            
            contentType: true,
            data: obj_list,
            fakedb: [

            ]
        }, false, false, false, null);
    },
    /*------------------------------------------
	--Discription: Generating html on interface DangKyDichVu
	--ULR:  Modules
	-------------------------------------------*/
    genTable_DKDV: function (data, iPager) {
        var me = this;
        var jsonForm = {
            strTable_Id: "tbldata_KKDV",
            aaData: data,
            bPaginate: {
                strFuntionName: "main_doc.CapNhatThongTin.getList_DKDV()",
                iDataRow: iPager,
            },
            sort: true,
            colPos: {
                left: [2, 4, 5, 6],
                center: [1, 3, 7, 8],
                fix: [0]
            },
            aoColumns: [
                {
                    "mDataProp": "MASO"
                },
                {
                    "mRender": function (nRow, aData) {
                        var strHoTen = edu.util.returnEmpty(aData.HODEM) + " " + edu.util.returnEmpty(aData.TEN);
                        return '<span>' + strHoTen + '</span>';
                    }
                },
                {
                    "mDataProp": "NGAYSINH"
                },
                {
                    "mDataProp": "TENLOPHOC"
                },
                {
                    "mDataProp": "TENNGANHHOC"
                },
                {
                    "mDataProp": "MAKHOAHOC"
                },
                {
                    "mDataProp": "TINHTRANGNGUOIHOC"
                }, {
                    "mRender": function (nRow, aData) {
                        var html = '';
                        html += '<a href="#" id="capnhat_' + aData.SMS_DOITUONG_ID + '" class="btnCapNhat">';
                        html += '<span class="lang label label-primary" key="">';
                        html += '<i class="fa fa-phone"></i>';
                        html + '</span>';
                        html += '</a>';
                        return html;
                    }
                }
            ]
        };
        edu.system.loadToTable_data(jsonForm);
        /*III. Callback*/
    },
    /*------------------------------------------
	--Discription: Modal input sdt cap nhat
	-------------------------------------------*/
}