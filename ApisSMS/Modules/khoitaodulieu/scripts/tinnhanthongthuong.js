/*----------------------------------------------
--Author: nnthuong
--Phone: 01692602793
--Date of created: 17/05/2018
--Input: 
--Output:
--API URL: SMS_DoiTuong
--Note:
--Updated by:
--Date of updated:
----------------------------------------------*/
function TinNhanThongThuong() { };
TinNhanThongThuong.prototype = {
    valid_TNTT: [],
    html_TNTT: {},
    input_TNTT: {},
    dtTinNhan: '',

    init: function () {
        var me = this;
        /*------------------------------------------
		--Discription: Initial system
		-------------------------------------------*/
        edu.system.page_load();
        /*------------------------------------------
		--Discription: Initial local
		-------------------------------------------*/
        //me.getList_HeDaoTao();
        $('#dropHeDaoTao_TNTT').on('select2:select', function () {
            me.getList_KhoaDaoTao();
        });
        $('#dropKhoaDaoTao_TNTT').on('select2:select', function () {
            me.getList_NganhDaoTao();
        });
        /*------------------------------------------
		--Discription: config DoiTuong
		-------------------------------------------*/
        me.hideZone_PhamViKhac();
        me.input_TNTT = {
            table_id: "tblTinNhan",
            strTieuDe: "txtTieuDe",
            strHocKy: "txtNoiDung",
            strNguoiThucHien_Id: edu.system.userId,
            strLoaiTin_Id: "THONGBAO",
            strKyHieuPhanCach: "txtKyTuPhanCach",
            strTuKhoa_Search: "txtTuKhoa_TinNhan",
        };
        me.valid_TNTT = [
            { "MA": me.input_TNTT.strTieuDe, "THONGTIN1": "1" },
            { "MA": me.input_TNTT.strHocKy, "THONGTIN1": "1" },
            { "MA": me.input_TNTT.strKyHieuPhanCach, "THONGTIN1": "1" },
			//1-empty, 2-float, 3-int, 4-date, seperated by "#" character...
        ];
        
        /*------------------------------------------
		--Discription: Action_main TimKiem/Chuyen Tab/
		--Order:
		-------------------------------------------*/
        $(document).delegate('a[href="#tab2_tinnhandatao"]', 'click', function () {
            //Load 1 lan khi click ao tab
            if (me.dtTinNhan.length == 0) {
                me.getList_TinNhan();
            }
        });
        $("#btnRefresh_TinNhan").click(function () {
            me.getList_TinNhan();
        });
        $("#btnSearch_TNTT").click(function () {
            me.getList_TinNhan();
        });
        /*------------------------------------------
		--Discription: Action KhoiTao
		-------------------------------------------*/
        $("#btnSave_KhoiTao").click(function () {
            var valid = edu.util.checkInputForm_Valid(me.valid_TNTT);
            if (valid == true) {
                me.TaoHangDoi_ThongBao_TuDong();
            }
        });
        $("#btnRewite_KhoiTao").click(function () {
            me.rewrite();
        });
        $('#dropPhamViKhoiTao').on('select2:select', function () {
            var selectedValue = $(this).find('option:selected').val();
            console.log("selectedValue: " + selectedValue);
            if (selectedValue == 1) {
                me.hideZone_PhamViKhac();
            }
            else {
                me.showZone_PhamViKhac();
            }
        });
        /*------------------------------------------
		--Discription: Upload file
		-------------------------------------------*/
        //edu.system.uploadImport(["uploadFile_TNTT"], "");
        edu.system.getList_MauImport("zonebtnTTTT");
    },
    rewrite: function () {
        //reset id
        var me = this;
        //
        var arrId = ["txtTieuDe", "txtNoiDung", "txtKyTuPhanCach"];
        edu.util.resetValByArrId(arrId);
    },
    /*------------------------------------------
	--Discription: ThongBao
	-------------------------------------------*/
    TaoHangDoi_ThongBao_TuDong: function () {
        var me = this;
        var obj_notify = {};
        //--Edit
        var obj_save = {
            'action'                : 'SMS_NhiemVu_HangDoi/TaoHangDoi_ThongBao_TuDong',
            'versionAPI'            : 'v1.0',

            'strTieuDe'             : edu.util.getValById(me.input_TNTT.strTieuDe),
            'strHocKy'              : edu.util.getValById(me.input_TNTT.strHocKy),
            'strNguoiThucHien_Id'   : me.input_TNTT.strNguoiThucHien_Id,
            'strLoaiTin_Id'         : me.input_TNTT.strLoaiTin_Id,
            'strKyHieuPhanCach'     : edu.util.getValById(me.input_TNTT.strKyHieuPhanCach),
            'strHeDaoTao_Ma'        : edu.util.getValById("dropHeDaoTao_TNTT"),
            'strKhoaDaoTao_Ma'      : edu.util.getValById("dropKhoaDaoTao_TNTT"),
            'strNganhDaoTao_Ma'     : edu.util.getValById("dropNganhDaoTao_TNTT")
        };
        //default
        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    edu.system.alert("Khởi tạo dữ liệu thành công, vui lòng chạy tiến trình trên thanh taskbar!");
                    edu.extend.getList_HangDoi();
                }
                else {
                    edu.system.alert("SMS_NhiemVu_HangDoi.TaoHangDoi_ThongBao_TuDong: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("SMS_NhiemVu_HangDoi/TaoHangDoi_ThongBao_TuDong (er): " + JSON.stringify(er), "w");
            },
            type: "POST",
            action: obj_save.action,
            
            contentType: true,
            data: obj_save,
            fakedb: [
            ]
        }, false, false, false, null);
    },
    getList_TinNhan: function () {
        var me = this;

        //--Edit
        var obj_list = {
            'action': 'SMS_QuanLyTinNhan/LayDanhSach',
            
            'strSMS_DoiTuong_Id': "",
            'strTinhTrang_Id': 0,//1 da gui, 0 chua gui, -1 da gui nhung loi
            'strLoaiTin_Id': me.input_TNTT.strLoaiTin_Id,
            'iChiLayKhiConTien': 1,// 1 con tien, 0 khong con tien
            'strNguoiThucHien_Id': "",
            'strTuKhoa': edu.util.getValById(me.input_TNTT.strTuKhoa_Search),
            'pageIndex': edu.system.pageIndex_default,
            'pageSize': edu.system.pageSize_default,
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    if (edu.util.checkValue(data.Data)){
                        me.dtTinNhan = data.Data;
                        me.genTable_TinNhan(data.Data, data.Pager);
                    } 
                }
                else {
                    edu.system.alert("SMS_QuanLyTinNhan/LayDanhSach: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("SMS_QuanLyTinNhan/LayDanhSach (er): " + JSON.stringify(er), "w");
            },
            type: "GET",
            action: obj_list.action,
            
            contentType: true,
            data: obj_list,
            fakedb: [

            ]
        }, false, false, false, null);
    },
    genTable_TinNhan: function (data, iPager) {
        var me = this;
        $("#tab2_total").html(iPager);
        var jsonForm = {
            strTable_Id: me.input_TNTT.table_id,
            aaData: data,
            bPaginate: {
                strFuntionName: "main_doc.TinNhanThongThuong.getList_TinNhan()",
                iDataRow: iPager,
            },
            sort: true,
            colPos: {
                left: [2, 4, 5],
                center: [1, 3],
                fix: [0]
            },
            aoColumns: [
                {
                    "mDataProp": "SMS_DOITUONG_MASO"
                },
                {
                    "mRender": function (nRow, aData) {
                        var strHoTen = edu.util.returnEmpty(aData.SMS_DOITUONG_HODEM) + " " + edu.util.returnEmpty(aData.SMS_DOITUONG_TEN);
                        return '<span>' + strHoTen + '</span>';
                    }
                },
                {
                    "mDataProp": "SODIENTHOAI"
                },
                {
                    "mDataProp": "TIEUDE"
                },
                {
                    "mDataProp": "NOIDUNG"
                }
            ]
        };
        edu.system.loadToTable_data(jsonForm);
        /*III. Callback*/
    },
    /*------------------------------------------
	--Discription: get He/Khoa/Nganh ==> Access DB to get theo DoiTuongKhoiTao
	-------------------------------------------*/
    getList_HeDaoTao: function () {
        var me = this;

        //--Edit
        var obj_list = {
            'action'                : 'SMS_ThamSo/LayDSHeDaoTao',
            'versionAPI'            : 'v1.0',

            'strNguoiThucHien_Id'   : "",
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    var dtResult = [];
                    if (edu.util.checkValue(data.Data)) {
                        dtResult = data.Data;
                    }
                    else {
                        dtResult = [];
                    }
                    me.genCombo_HeDaoTao(dtResult);
                }
                else {
                    edu.system.alert("SMS_ThamSo/LayDSHeDaoTao: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("SMS_ThamSo/LayDSHeDaoTao (er): " + JSON.stringify(er), "w");
            },
            type: "GET",
            action: obj_list.action,
            
            contentType: true,
            data: obj_list,
            fakedb: [

            ]
        }, false, false, false, null);
    },
    getList_KhoaDaoTao: function () {
        var me = this;

        //--Edit
        var obj_list = {
            'action'                : 'SMS_ThamSo/LayDSKhoaDaoTao',
            'versionAPI'            : 'v1.0',

            'strNguoiThucHien_Id'   : "",
            'strMaHeDaoTao'         : edu.util.getValById("dropHeDaoTao_TNTT"),
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    var dtResult = [];
                    if (edu.util.checkValue(data.Data)) {
                        dtResult = data.Data;
                    }
                    else {
                        dtResult = [];
                    }
                    me.genCombo_KhoaDaoTao(dtResult);
                }
                else {
                    edu.system.alert("SMS_ThamSo/LayDSKhoaDaoTao: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("SMS_ThamSo/LayDSKhoaDaoTao (er): " + JSON.stringify(er), "w");
            },
            type: "GET",
            action: obj_list.action,
            
            contentType: true,
            data: obj_list,
            fakedb: [

            ]
        }, false, false, false, null);
    },
    getList_NganhDaoTao: function () {
        var me = this;

        //--Edit
        var obj_list = {
            'action'                : 'SMS_ThamSo/LayDSNganhDaoTao',
            'versionAPI'            : 'v1.0',

            'strNguoiThucHien_Id'   : "",
            'strMaHeDaoTao'         : edu.util.getValById("dropHeDaoTao_TNTT"),
            'strMaKhoaDaoTao'       : edu.util.getValById("dropKhoaDaoTao_TNTT"),
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    var dtResult = [];
                    if (edu.util.checkValue(data.Data)) {
                        dtResult = data.Data;
                    }
                    else {
                        dtResult = [];
                    }
                    me.genCombo_NganhDaoTao(dtResult);
                }
                else {
                    edu.system.alert("SMS_ThamSo/LayDSNganhDaoTao: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("SMS_ThamSo/LayDSNganhDaoTao (er): " + JSON.stringify(er), "w");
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
	--Discription: get He/Khoa/Nganh ==> gen HTML
	-------------------------------------------*/
    genCombo_HeDaoTao: function (data) {
        var me = this;
        var obj = {
            data: data,
            renderInfor: {
                id: "MAHEDAOTAO",
                parentId: "",
                name: "TENHEDAOTAO",
                code: "",
                avatar: ""
            },
            renderPlace: ["dropHeDaoTao_TNTT"],
            type: "",
            title: "Chọn hệ đào tạo",
        }
        edu.system.loadToCombo_data(obj);
    },
    genCombo_KhoaDaoTao: function (data) {
        var me = this;
        var obj = {
            data: data,
            renderInfor: {
                id: "MAKHOAHOC",
                parentId: "",
                name: "MAKHOAHOC",
                code: "",
                avatar: ""
            },
            renderPlace: ["dropKhoaDaoTao_TNTT"],
            type: "",
            title: "Chọn khóa đào tạo",
        }
        edu.system.loadToCombo_data(obj);
    },
    genCombo_NganhDaoTao: function (data) {
        var me = this;
        var obj = {
            data: data,
            renderInfor: {
                id: "MANGANHHOC",
                parentId: "",
                name: "TENNGANHHOC",
                code: "",
                avatar: ""
            },
            renderPlace: ["dropNganhDaoTao_TNTT"],
            type: "",
            title: "Chọn ngành đào tạo",
        }
        edu.system.loadToCombo_data(obj);
    },
    /*------------------------------------------
	--Discription: show/hide zone phamvikhac
	-------------------------------------------*/
    showZone_PhamViKhac: function () {
        var $phamvi = "#zonePhamVi_Khac";
        $($phamvi).show();
    },
    hideZone_PhamViKhac: function () {
        var $phamvi = "#zonePhamVi_Khac";
        $($phamvi).hide();
    }
}