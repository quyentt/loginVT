/*----------------------------------------------
--Author        : nnthuong
--Phone         : 01692602793
--DateOfCreated : 17/05/2018
--API URL       : SMS_ThanhToanNapTien
--UpdatedBy     : nnthuong
--DateOfUpdated : 14/09/2018 (lan 1)
----------------------------------------------*/
function ThanhToanNapTien() { };
ThanhToanNapTien.prototype = {
    valid_TTNT: [],
    html_TTNT: {},
    input_TTNT: {},
    dtDoiTuong: [],
    strDoiTuong_Id: '',

    init: function () {
        var me = this;
        /*------------------------------------------
		--Discription: Initial system
		-------------------------------------------*/
        edu.system.page_load();
        /*------------------------------------------
		--Discription: Initial local
		-------------------------------------------*/
        me.page_load();
        /*------------------------------------------
		--Discription: [1] Action DoiTuong DangKyDichVu
		--Order: Nạp tiền/ lịch sử
		-------------------------------------------*/
        $("#tblDoiTuong_TTNT").delegate(".btnSelect_DoiTuong_TTNT", "click", function () {
            var strDoiTuong_Id = this.id;
            strDoiTuong_Id = edu.util.cutPrefixId(/doituong_id/g, strDoiTuong_Id);

            if (edu.util.checkValue(strDoiTuong_Id)) {
                me.strDoiTuong_Id = strDoiTuong_Id;
                edu.util.objGetDataInData(strDoiTuong_Id, me.dtDoiTuong, "SMS_DOITUONG_ID", me.genDetail_DoiTuong_DKDV);
                me.getList_TTNT();
            }
        });
        $("#tblDoiTuong_TTNT").delegate(".btnPopover_DoiTuong_TTNT", "mouseenter", function () {
            var id = this.id;
            //updating....
        });
        $("#btnRefresh").click(function () {
            me.getList_DoiTuong_DKDV();
        });
        $("#btnSearch_TTNT").click(function () {
            me.getList_DoiTuong_DKDV();
        });
        $("#txtKeyWord_DoiTuong_TTNT").keypress(function (e) {
            if (e.which == 13) {
                e.preventDefault();
                me.getList_DoiTuong_DKDV();
            }
        });
        /*------------------------------------------
		--Discription: [2] Action ThanhToanNapTien
		--Order: 
		-------------------------------------------*/
        $("#zone_list_ttnt").delegate(".btnNapTien", "click", function () {
            edu.util.toggle_overide("zone-bus-ttnt", "zone_input_ttnt");
        });
        $("#zone_input_ttnt").delegate(".btnClose_NapTien", "click", function () {
            edu.util.toggle_overide("zone-bus-ttnt", "zone_list_ttnt");
        });
        $("#btnSave_NapTien").click(function () {
            if (edu.util.checkValue(me.strDoiTuong_Id)) {
                var valid = edu.util.checkInputForm_Valid(me.valid_TTNT);
                if (valid == true) {
                    me.save_TTNT();
                }
            }
            else {
                edu.system.alert("Vui lòng chọn đối tượng cần nạp tiền", "w");
            }
        });
        $("#tbldata_LichSu").delegate(".btnHuyNapTien_TTNT", "click", function () {
            var strThanhToanNapTien_Id = this.id;
            strThanhToanNapTien_Id = edu.util.cutPrefixId(/naptien_id/g, strThanhToanNapTien_Id);

            if (edu.util.checkValue(strThanhToanNapTien_Id)) {
                edu.system.confirm("Bạn có chắc chắn muốn hủy nạp tiền?");
                $(document).delegate("#btnYes", "click", function (e) {
                    me.delete_TTNT(strThanhToanNapTien_Id);
                });
                return false;
            }
        });
    },
    /*------------------------------------------
	--Discription: [0] Common
	-------------------------------------------*/
    page_load: function(){
        var me = this;
        edu.util.toggle_overide("zone-bus-ttnt", "zone_list_ttnt");
        //config 
        me.html_TTNT = {
            table_id: "tbldata_TTNT",
            prefix_id: "chkSelect_TTNT",
            regexp: /chkSelect_TTNT/g,
            chkOne: "chkSelectOne_TTNT",
            btn_edit: "btnEditRole_TTNT",
            btn_save_id: "btnSave",
            btn_save_tl: "Lưu",
        };
        me.input_TTNT = {
            strSMS_DoiTuong_Id: "",
            dSoTien: "txtSoTien",
            strEmail: "txtEmail",
            strMoTa: "txtMoTa",
            strNguoiThucHien_Id: "",
            strId: "",

            strSMS_DoiTuong_Id_Search: "",
            strNguoiThucHien_Id_Search: "",
            strTuKhoa_Search: "",
            pageIndex_Search: "",
            pageSize_Search: "",
        };
        me.valid_TTNT = [
			{ "MA": me.input_TTNT.dSoTien, "THONGTIN1": "1" },
			//1-empty, 2-float, 3-int, 4-date, seperated by "#" character...
        ];
        /*------------------------------------------
		--Discription: config DangKyDichVu
		-------------------------------------------*/
        me.getList_DoiTuong_DKDV();
    },
    rewrite: function () {
        //reset id
        var me = this;
        me.input_TTNT.strId = "";
        edu.system.createModal(me.html_TTNT);
        //
        var arrId = ["txtSoTien", "txtEmail","txtMoTa"];
        edu.util.resetValByArrId(arrId);
    },
    /*------------------------------------------
	--Discription: [1] Access DB (DoiTuong) DangKyDichVu
	-------------------------------------------*/
    getList_DoiTuong_DKDV: function () {
        var me = this;

        //--Edit
        var obj_list = {
            'action': 'SMS_DangKyDichVu/LayDanhSach',
            
            'pageIndex': edu.system.pageIndex_default,
            'pageSize': edu.system.pageSize_default,
            'strTinhTrang_Id': 1,
            'strSMS_DoiTuong_Id': "",
            'strNguoiThucHien_Id': "",
            'strTuKhoa': $("#txtKeyWord_DoiTuong_TTNT").val(),
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    var dtResutl = [];
                    var iPager = 0;
                    if (edu.util.checkValue(data.Data)) {
                        dtResutl = data.Data;
                        iPager = data.Pager;
                    }
                    me.dtDoiTuong = dtResutl;
                    me.genTable_DoiTuong_DKDV(dtResutl, iPager);
                }
                else {
                    edu.system.alert("SMS_DangKyDichVu.LayDanhSach: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("SMS_DangKyDichVu.LayDanhSach (er): " + JSON.stringify(er), "w");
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
	--Discription: [1] Gen html (DoiTuong) DangKyDichVu
	--ULR:  
	-------------------------------------------*/
    genTable_DoiTuong_DKDV: function (data, iPager) {
        var me = this;
        $("#lblTong_DangKy_TTNT").html(iPager);
        var jsonForm = {
            strTable_Id: "tblDoiTuong_TTNT",
            aaData: data,
            bPaginate: {
                strFuntionName: "main_doc.ThanhToanNapTien.getList_DoiTuong_DKDV()",
                iDataRow: iPager,
            },
            sort: true,
            arrClassName: ["btnPopover_DoiTuong_TTNT"],
            bHiddenOrder: true,
            bHiddenHeader: true,
            colPos: {
                left: [2],
                center: [1],
                fix: [0]
            },
            aoColumns: [
                {
                    "mRender": function (nRow, aData) {
                        return '<img src="' + edu.system.getRootPathImg("/upload/avatar/no-avatar.png") + '" class="table-img" />';
                    }
                }
                , {
                    "mRender": function (nRow, aData) {
                        var strHoTen = edu.util.returnEmpty(aData.HODEM) + " " + edu.util.returnEmpty(aData.TEN);
                        var strMaSo = edu.util.returnEmpty(aData.MASO);
                        var strNgaySinh = edu.util.returnEmpty(aData.NGAYSINH);
                        var html = '';
                        html += '<span class="">' + strHoTen + '</span><br />';
                        html += '<span>' + strMaSo + '</span><br />';
                        html += '<span><i>' + strNgaySinh + '</i></span>';
                        return html;
                    }
                }
                , {
                    "mRender": function (nRow, aData) {
                        //condition: 0- chua nhap hoc || 1 - da nhap hoc
                        var html = '';
                        html += '<span><a id="doituong_id' + aData.SMS_DOITUONG_ID + '" class="btn btn-default btn-circle color-active btnSelect_DoiTuong_TTNT">Chọn</a></span>';
                        //var iDaNhapHoc = aData.DANHAPHOC;
                        //if (iDaNhapHoc == 1) {
                        //    html += '<br /><span><a><i class="fa fa-tag"></i></a></span>'
                        //}
                        //else {
                        //    //nothing
                        //}
                        return html;
                    }
                }
            ]
        };
        edu.system.loadToTable_data(jsonForm);
        /*III. Callback*/
    },
    genDetail_DoiTuong_DKDV: function (data) {
        var me = this;
        var data = data[0];
        //1. id gen place
        var strHoTen = edu.util.returnEmpty(data.HODEM) + " " + edu.util.returnEmpty(data.TEN);
        var strMaSo = edu.util.returnEmpty(data.MASO);
        var strNgaySinh = edu.util.returnEmpty(data.NGAYSINH);
        var strSoDienThoai = "";

        var strKhoaQuanLy = edu.util.returnEmpty(data.TENKHOAQUANLY);
        var strNganhHoc = edu.util.returnEmpty(data.TENNGANHHOC);

        var dTongTienDaNop = edu.util.returnZero(data.TONGTIENDANOP);
        var dTongTienDu = edu.util.returnZero(data.SOTIENCONLAI);
        //3. fill data into place Kinh tế

        edu.util.viewHTMLById("lblHoTen_TTNT", strHoTen.toUpperCase());
        edu.util.viewHTMLById("lblMaSo_TTNT", strMaSo);
        edu.util.viewHTMLById("lblNgaySinh_TTNT", strNgaySinh);
        edu.util.viewHTMLById("lblSoDienThoai_TTNT", strSoDienThoai);

        edu.util.viewHTMLById("lblKhoaQuanLy_TTNT", strKhoaQuanLy);
        edu.util.viewHTMLById("lblNganhHoc_TTNT", strNganhHoc);

        edu.util.viewHTMLById("lblTongTienDaNop",  edu.util.formatCurrency(dTongTienDaNop));
        edu.util.viewHTMLById("lblTongTienDu", edu.util.formatCurrency(dTongTienDu));

    },
    /*------------------------------------------
	--Discription: [2] Access DB ThanhToanNapTien
	-------------------------------------------*/
    save_TTNT: function () {
        var me = this;
        var obj_notify = {};
        //--Edit
        var obj_save = {
            'action'            : 'SMS_ThanhToanNapTien/ThemMoi',
            'versionAPI'        : 'v1.0',
            'strId'             : me.input_TTNT.strId,
            'strNguoiThucHien_Id': edu.system.userId,
            'strSMS_DoiTuong_Id': me.strDoiTuong_Id,
            'dSoTien'           : edu.util.convertStrToNum(edu.util.getValById(me.input_TTNT.dSoTien)),
            'strEmail'          : edu.util.getValById(me.input_TTNT.strEmail),
            'strMoTa'           : edu.util.getValById(me.input_TTNT.strMoTa),
        };
        //default
        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    if (!edu.util.checkValue(me.input_TTNT.strId)) {
                        //1. notify start to send
                        var obj = {
                            title: "Thông báo",
                            content: "Thêm mới thành công!",
                            time: 3000,
                        }
                        edu.system.alertTimer(obj);
                    }
                    me.getList_TTNT();
                }
                else {
                    var obj = {
                        content: "SMS_ThanhToanNapTien.ThemMoi: " + data.Message,
                        type: "w"
                    }
                    edu.system.alertOnModal(obj);
                }
                
            },
            error: function (er) {
                
                var obj = {
                    content: "SMS_ThanhToanNapTien.ThemMoi (er): " + JSON.stringify(er),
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
    getList_TTNT: function () {
        var me = this;

        //--Edit
        var obj_list = {
            'action'                : 'SMS_ThanhToanNapTien/LayDanhSach',
            'versionAPI'            : 'v1.0',
            'pageIndex'             : edu.system.pageIndex_default,
            'pageSize'              : edu.system.pageSize_default,
            'strSMS_DoiTuong_Id'    : me.strDoiTuong_Id,
            'strNguoiThucHien_Id'   : '',
            'strTuKhoa'             : '',
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    me.dt_TTNT = data.Data;
                    me.genTable_TTNT(data.Data, data.Pager);
                }
                else {
                    var obj = {
                        content: "SMS_ThanhToanNapTien.LayDanhSach: " + data.Message,
                        type: "w"
                    }
                    edu.system.alertOnModal(obj);
                }
                
            },
            error: function (er) {
                
                var obj = {
                    content: "SMS_ThanhToanNapTien.LayDanhSach (er): " + JSON.stringify(er),
                    type: "w"
                }
                edu.system.alertOnModal(obj);
            },
            type: "GET",
            action: obj_list.action,
            
            contentType: true,
            data: obj_list,
            fakedb: [

            ]
        }, false, false, false, null);
    },
    getDetail_TTNT: function (strId) {
        var me = this;
        //view data --Edit
        var obj_detail = {
            'action': 'SMS_ThanhToanNapTien/LayChiTiet',
            
            'strId': me.input_TTNT.strId
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    var mystring = JSON.stringify(data.Data);
                    var json = $.parseJSON(mystring);
                    if (json.length > 0) {
                        me.dt_TTNT = data.Data;
                        me.viewForm_TTNT(data.Data[0]);
                    }
                }
                else {
                    edu.system.alert("SMS_ThanhToanNapTien.LayChiTiet: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("SMS_ThanhToanNapTien.LayChiTiet (er): " + JSON.stringify(er), "w");
            },
            type: "GET",
            action: obj_detail.action,
            
            contentType: true,
            data: obj_detail,
            fakedb: [
            ]
        }, false, false, false, null);
    },
    delete_TTNT: function (Ids) {
        var me = this;
        //--Edit
        var obj_delete = {
            'action': 'SMS_ThanhToanNapTien/Xoa',
            
            'strId': Ids,
            'strNguoiThucHien_Id': edu.system.userId,
        }
        //default
        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    edu.system.afterComfirm(me.html_TTNT);
                    me.getList_TTNT();
                }
                else {
                    var obj_error = {
                        conten: "SMS_ThanhToanNapTien.Xoa: " + data.Message,
                        code: "w"
                    }
                    edu.system.afterComfirm(obj_error);
                }
                
            },
            error: function (er) {
                
                var obj_error = {
                    conten: "SMS_ThanhToanNapTien.Xoa (er): " + JSON.stringify(er),
                    code: "w"
                }
                edu.system.afterComfirm(obj_error);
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
	--Discription: [2] Gen html ThanhToanNapTien
	--ULR:  
	-------------------------------------------*/
    genTable_TTNT: function (data, iPager) {
        var me = this;
        var jsonForm = {
            strTable_Id: "tbldata_LichSu",
            aaData: data,
            bPaginate: {
                strFuntionName: "main_doc.ThanhToanNapTien.getList_TTNT()",
                iDataRow: iPager,
            },
            sort: true,
            colPos: {
                left: [],
                center: [0, 3],
                right: [2],
                fix: [0],
                left:[1]
            },
            aoColumns: [
                {
                    "mDataProp": "NGAYTAO_DD_MM_YYYY_HHMMSS"
                }
                , {
                    "mRender": function (nRow, aData) {
                        var html = '';
                        html += '<span class="color-active">';
                        html += edu.util.formatCurrency(aData.SOTIEN);
                        html + '</span>';
                        return html;
                    }
                }
                , {
                    "mRender": function (nRow, aData) {
                        var html = '';
                        html += '<span><a id="naptien_id' + aData.ID + '" class="btnHuyNapTien_TTNT" href="#"><i class="fa fa-trash"></i></a></span>';
                        return html;
                    }
                }
            ]
        };
        edu.system.loadToTable_data(jsonForm);
        /*III. Callback*/
    },
}